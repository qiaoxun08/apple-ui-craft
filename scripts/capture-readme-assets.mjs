#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import gifenc from 'gifenc';
import pngjs from 'pngjs';

const { PNG } = pngjs;
const { GIFEncoder, applyPalette, quantize } = gifenc;
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const assetDirectory = join(projectRoot, 'assets', 'readme');
const tokenPath = join(projectRoot, 'tokens', 'ui-craft.tokens.json');
const port = Number(process.env.SHOWCASE_PORT || 4175);
const previewUrl = process.env.PREVIEW_URL || `http://127.0.0.1:${port}/`;

function hash(value) {
  return createHash('sha256').update(value).digest('hex');
}

function analyzePng(buffer) {
  const png = PNG.sync.read(buffer);
  let minimum = 255;
  let maximum = 0;
  let opaqueSamples = 0;
  for (let y = 0; y < png.height; y += 8) {
    for (let x = 0; x < png.width; x += 8) {
      const offset = (png.width * y + x) * 4;
      const luminance = Math.round(
        png.data[offset] * 0.2126 + png.data[offset + 1] * 0.7152 + png.data[offset + 2] * 0.0722,
      );
      minimum = Math.min(minimum, luminance);
      maximum = Math.max(maximum, luminance);
      if (png.data[offset + 3] > 0) opaqueSamples += 1;
    }
  }
  return {
    width: png.width,
    height: png.height,
    nonBlank: opaqueSamples > 0 && maximum - minimum > 8,
  };
}

function gifDimensions(buffer) {
  return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
}

async function waitForPreview() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(previewUrl);
      if (response.ok) return;
    } catch {
      // Preview may still be starting.
    }
    await new Promise(resolvePromise => setTimeout(resolvePromise, 100));
  }
  throw new Error(`Showcase preview did not start at ${previewUrl}`);
}

async function launchBrowser() {
  try {
    return await chromium.launch({ channel: 'chrome', headless: true });
  } catch {
    return chromium.launch({ headless: true });
  }
}

async function captureElement(page, selector, name, metadata) {
  const buffer = await page.locator(selector).screenshot();
  const analysis = analyzePng(buffer);
  const path = join(assetDirectory, name);
  await writeFile(path, buffer);
  return {
    name,
    kind: 'png',
    path: `assets/readme/${name}`,
    bytes: buffer.length,
    sha256: hash(buffer),
    ...analysis,
    source: metadata,
  };
}

async function captureViewport(page, name, metadata) {
  const buffer = await page.screenshot({ fullPage: false });
  const analysis = analyzePng(buffer);
  const path = join(assetDirectory, name);
  await writeFile(path, buffer);
  return {
    name,
    kind: 'png',
    path: `assets/readme/${name}`,
    bytes: buffer.length,
    sha256: hash(buffer),
    ...analysis,
    source: metadata,
  };
}

async function captureMotionGif(page) {
  await page.goto(`${previewUrl}?theme=light&motion=full&inspect=off`, { waitUntil: 'networkidle' });
  await page.locator('.spring-actions button').nth(2).click();
  const stage = page.locator('.spring-stage');
  const frames = [];
  let dimensions = null;
  for (let frame = 0; frame < 24; frame += 1) {
    const progress = 0.84 * (1 - ((1 - frame / 23) ** 3));
    await page.locator('.spring-puck').evaluate((element, value) => {
      element.style.transform = `translateX(calc((100cqi - var(--uc-space-10)) * ${value}))`;
    }, progress);
    const buffer = await stage.screenshot();
    const analysis = analyzePng(buffer);
    dimensions ??= analysis;
    frames.push(PNG.sync.read(buffer));
  }

  const first = frames[0];
  const rgba = new Uint8Array(first.width * first.height * 4);
  for (const frame of frames) {
    rgba.set(frame.data);
    break;
  }
  const palette = quantize(rgba, 256);
  const encoder = GIFEncoder();
  for (const frame of frames) {
    encoder.writeFrame(applyPalette(frame.data, palette), frame.width, frame.height, {
      palette,
      delay: 80,
      repeat: 0,
    });
  }
  encoder.finish();
  const buffer = Buffer.from(encoder.bytes());
  const path = join(assetDirectory, 'motion-lab.gif');
  await writeFile(path, buffer);
  return {
    name: 'motion-lab.gif',
    kind: 'gif',
    path: 'assets/readme/motion-lab.gif',
    bytes: buffer.length,
    sha256: hash(buffer),
    width: gifDimensions(buffer).width,
    height: gifDimensions(buffer).height,
    nonBlank: dimensions.nonBlank,
    frames: frames.length,
    source: 'showcase#motion-lab',
  };
}

async function main() {
  await mkdir(assetDirectory, { recursive: true });
  const tokenContract = JSON.parse(await readFile(tokenPath, 'utf8'));
  const tokenHash = hash(JSON.stringify(tokenContract));
  const previewProcess = process.env.PREVIEW_URL
    ? null
    : spawn('npm', ['run', 'preview', '--workspace', 'showcase', '--', '--port', String(port)], {
      cwd: projectRoot,
      stdio: 'ignore',
    });

  let browser;
  try {
    await waitForPreview();
    browser = await launchBrowser();
    const context = await browser.newContext({
      viewport: { width: 1440, height: 960 },
      deviceScaleFactor: 1,
      colorScheme: 'light',
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const assets = [];

    await page.goto(`${previewUrl}?theme=light&motion=full&inspect=off`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { await document.fonts.ready; return true; });
    assets.push(await captureViewport(page, 'hero-desktop.png', 'showcase#hero-light'));

    await page.goto(`${previewUrl}?theme=dark&motion=full&inspect=off`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { await document.fonts.ready; return true; });
    assets.push(await captureViewport(page, 'hero-dark.png', 'showcase#hero-dark'));

    await page.goto(`${previewUrl}?theme=light&motion=full&inspect=off`, { waitUntil: 'networkidle' });
    await page.locator('.comparator-section').scrollIntoViewIfNeeded();
    assets.push(await captureElement(page, '.comparator-section', 'comparison.png', 'showcase#comparison-split'));

    await page.locator('.state-section').scrollIntoViewIfNeeded();
    assets.push(await captureElement(page, '.state-section', 'state-matrix.png', 'showcase#state-matrix'));

    await page.goto(`${previewUrl}?theme=light&motion=full&inspect=tokens`, { waitUntil: 'networkidle' });
    await page.locator('.state-section').scrollIntoViewIfNeeded();
    assets.push(await captureElement(page, '.state-section', 'inspect-tokens.png', 'showcase#inspect-tokens'));

    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      colorScheme: 'light',
      reducedMotion: 'reduce',
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto(`${previewUrl}?theme=light&motion=full&inspect=off`, { waitUntil: 'networkidle' });
    await mobilePage.evaluate(async () => { await document.fonts.ready; return true; });
    assets.push(await captureViewport(mobilePage, 'mobile-hero.png', 'showcase#hero-mobile'));
    await mobileContext.close();

    assets.push(await captureMotionGif(page));
    await context.close();

    const manifest = {
      schemaVersion: 1,
      tokenHash,
      viewportPolicy: {
        desktop: '1440x960',
        mobile: '390x844',
        deviceScaleFactor: 1,
        font: 'Inter Variable Latin wght woff2',
      },
      assets,
    };
    await writeFile(join(assetDirectory, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    console.log(`Captured ${assets.length} README assets.`);
  } finally {
    await browser?.close();
    previewProcess?.kill('SIGTERM');
  }
}

await main();
