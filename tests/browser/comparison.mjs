// Run after npm run build. Set BROWSER=webkit to check WebKit instead of Chromium.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import { preview } from 'vite';

const useWebKit = process.env.BROWSER === 'webkit';
const server = process.env.PREVIEW_URL ? null : await preview({
  root: 'showcase', configFile: false, preview: { host: '127.0.0.1', port: 0 },
});
const url = process.env.PREVIEW_URL || server.resolvedUrls.local[0];
const errors = [];
const stage = '.comparison-stage';
const control = '.split-control';

async function open(browser, width, height, query, reducedMotion = 'no-preference') {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion, hasTouch: width <= 430 });
  page.setDefaultTimeout(4500);
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${url}?${query}#proof`);
  await page.waitForSelector(control);
  await page.evaluate(() => document.fonts.ready);
  await settle(page);
  return page;
}

function settle(page) {
  return page.evaluate(() => new Promise(resolve => requestAnimationFrame(() =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())))));
}

const value = async page => Number(await page.locator(control).getAttribute('aria-valuenow'));
async function scroll(page, top) {
  await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), top);
  await settle(page);
}

async function expectValue(page, target) {
  await page.waitForSelector(`${control}[aria-valuenow="${target}"]`);
  assert.equal(await value(page), target);
}

async function checkScreens(browser) {
  let count = 0;
  for (const lang of ['zh', 'en']) {
    for (const [index, width] of [320, 390, 561, 768, 1024, 1440].entries()) {
      const ambient = ['aurora', 'graphite', 'dawn'][index % 3];
      const theme = index % 2 ? 'light' : 'dark';
      const page = await open(browser, width, 900, `lang=${lang}&theme=${theme}&ambient=${ambient}&capture=1`);
      for (let scene = 0; scene < 3; scene++) {
        await page.locator('.scenario-tabs button').nth(scene).click();
        await expectValue(page, 50);
        const problems = await page.locator('#proof').evaluate(section => {
          const issues = [];
          const get = selector => section.querySelector(selector).getBoundingClientRect();
          const frame = get('.comparison-stage');
          const thumb = get('.split-knob');
          if (Math.abs(thumb.x + thumb.width / 2 - frame.x - frame.width / 2) > 1) issues.push('thumb');
          if (section.scrollWidth > section.clientWidth + 1) issues.push('section overflow');
          for (const item of section.querySelectorAll('.scenario-content, .scenario-content *, .comparator-toolbar button')) {
            if (item.clientWidth && item.scrollWidth > item.clientWidth + 1) issues.push(item.className || item.tagName);
          }
          for (const selector of ['.scenario-content', '.scenario-heading', 'h3', '.command-list', '.motion-dock', 'fieldset']) {
            if (!section.querySelector('.original-layer ' + selector)) continue;
            const a = get('.original-layer ' + selector);
            const b = get('.after-layer ' + selector);
            if (['x', 'y', 'width', 'height'].some(k => Math.abs(a[k] - b[k]) > 1)) issues.push(selector);
            if (b.y < frame.y || b.bottom > frame.bottom + 1) issues.push('clipped ' + selector);
          }
          return issues;
        });
        assert.deepEqual(problems, [], [lang, width, scene, ...problems].join(' '));
        count++;
      }
      await page.close();
    }
  }
  console.log(`${count} layouts aligned across three scenes and two languages`);
}

async function checkInteraction(browser, width, height) {
  const page = await open(browser, width, height, 'lang=zh');
  const rail = page.locator('.comparison-runway');
  const slider = page.locator(control);
  const modes = page.locator('.compare-modes button');
  const start = await rail.evaluate(el => el.getBoundingClientRect().top + scrollY - parseFloat(el.firstChild.style.top));
  const travel = await rail.evaluate(el => el.offsetHeight - el.firstChild.offsetHeight);
  assert.ok(travel > 0, 'tall viewport should pin the panel');
  await scroll(page, start - 260);
  await expectValue(page, 0);
  await scroll(page, start + travel * 0.25);
  const split = await value(page);
  const rect = await slider.boundingBox();
  assert.ok(split > 0 && split < 100 && rect.y > 60 && rect.y + rect.height < height);
  await scroll(page, start + travel * 0.96);
  await expectValue(page, 100);
  assert.ok(Math.abs((await slider.boundingBox()).y - rect.y) < 1, 'panel must stay pinned through the wipe');
  await scroll(page, start + travel * 0.25);
  await expectValue(page, split);

  for (const [index, target] of [[0, 0], [2, 100], [1, 50]]) {
    await modes.nth(index).click();
    await page.waitForSelector(`${stage}[data-mode="${['before', 'split', 'after'][index]}"]`);
    await expectValue(page, target);
    if (index !== 1) {
      const clip = await page.locator('.after-layer').evaluate(el => el.style.clipPath);
      assert.equal(clip.includes('100%'), index === 0, clip);
    }
  }
  const point = fraction => rect.x + rect.width * fraction;
  const y = rect.y + rect.height / 2;
  await page.mouse.click(point(0.27), y);
  await expectValue(page, 27);
  await page.mouse.move(point(0.27), y);
  await page.mouse.down();
  await page.mouse.move(point(0.72), y, { steps: 8 });
  await page.mouse.up();
  await expectValue(page, 72);
  const top = await page.evaluate(() => scrollY);
  await scroll(page, top + 4);
  assert.ok(Math.abs(await value(page) - 72) <= 1, 'no jump at handoff');
  await scroll(page, top + 100);
  assert.ok(await value(page) > 72);
  await scroll(page, top);
  await expectValue(page, 72);

  await slider.focus();
  for (const [key, result] of [['Home', 0], ['ArrowRight', 1], ['PageUp', 11], ['End', 100], ['ArrowLeft', 99]]) {
    await page.keyboard.press(key);
    await expectValue(page, result);
  }
  await modes.first().click();
  await modes.last().click();
  await page.waitForSelector(stage + '[data-mode="after"]');
  if (width === 390) {
    await page.touchscreen.tap(point(0.34), y);
    await expectValue(page, 34);
    if (!useWebKit) await checkTouchPan(page, point, y);
  }
  await page.close();
  console.log(`${width}×${height} scroll, presets, pointer, keyboard and handoff passed`);
}

async function checkTouchPan(page, point, y) {
  const client = await page.context().newCDPSession(page);
  const touch = (type, x, y) => client.send('Input.dispatchTouchEvent', {
    type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }],
  });
  const top = await page.evaluate(() => scrollY);
  await touch('touchStart', point(0.34), y);
  for (const fraction of [0.40, 0.50, 0.60, 0.75]) await touch('touchMove', point(fraction), y);
  await touch('touchEnd');
  assert.ok(Math.abs(await value(page) - 75) <= 1);
  assert.equal(await page.evaluate(() => scrollY), top);
  await touch('touchStart', point(0.25), y);
  for (const dy of [15, 40, 60, 85]) await touch('touchMove', point(0.25), y - dy);
  await touch('touchEnd');
  await page.waitForFunction(before => scrollY > before, top);
  assert.ok(await value(page) >= 75, 'vertical pan must not become a tap');
  console.log('Chromium touch drag and native vertical pan passed');
}

async function checkMotionPreferences(browser) {
  for (const reduced of ['reduce', 'no-preference']) {
    const page = await open(browser, 390, 844, reduced === 'reduce' ? 'lang=zh' : 'motion=reduced', reduced);
    assert.equal(await page.locator('[data-pinned]').count(), 0);
    await page.locator('.compare-modes button').last().click();
    await scroll(page, await page.evaluate(() => scrollY + 125));
    await expectValue(page, 100);
    await page.locator(control).press('Home');
    await expectValue(page, 0);
    await page.close();
  }
  const page = await open(browser, 844, 390, 'lang=en');
  assert.equal(await page.locator('.comparison-runway[data-pinned]').count(), 0);
  const before = await value(page);
  await scroll(page, await page.evaluate(() => scrollY + 200));
  assert.ok(await value(page) > before);
  await page.close();
  console.log('Reduced motion and short viewport passed');
}

async function checkHeader(browser) {
  for (const [width, height] of [[320, 568], [844, 390], [1200, 768]]) {
    const page = await open(browser, width, height, 'lang=en');
    await scroll(page, await page.evaluate(() => scrollY + 200));
    const toggle = page.locator('.inspector-toggle');
    const panel = page.locator('.inspector-pill');
    const rect = await toggle.boundingBox();
    assert.ok(rect.y + rect.height <= (await page.locator('.comparison-caption').boundingBox()).y);
    await toggle.click();
    assert.ok(await panel.evaluate(el => el.scrollWidth === el.clientWidth &&
      el.getBoundingClientRect().bottom <= innerHeight));
    await panel.getByRole('button', { name: 'Dark', exact: true }).click();
    await page.waitForSelector('html[data-ui-craft-theme="dark"]');
    await page.keyboard.press('Escape');
    assert.ok(await toggle.evaluate(el => el === document.activeElement));
    await toggle.click();
    await page.mouse.click(2, 115);
    assert.ok(await panel.isHidden());
    await page.close();
  }
  console.log('Header controls, Escape and outside dismissal passed');
}

let browser;
try {
  browser = useWebKit
    ? await webkit.launch({ executablePath: process.env.WEBKIT_EXECUTABLE_PATH })
    : await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
  await checkScreens(browser);
  await checkInteraction(browser, 1440, 900);
  await checkInteraction(browser, 390, 844);
  await checkMotionPreferences(browser);
  await checkHeader(browser);
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server?.close();
}
