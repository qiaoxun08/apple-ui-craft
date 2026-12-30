#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import pngjs from 'pngjs';
import { resolveConfinedPath } from './confined-path.mjs';

const { PNG } = pngjs;
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const assetDirectory = join(projectRoot, 'assets', 'readme');

export function resolveAssetPath(rawPath) {
  const resolved = resolveConfinedPath(projectRoot, rawPath);
  const rel = relative(projectRoot, resolved.fullPath).split('\\').join('/');
  if (rel !== 'assets/readme' && !rel.startsWith('assets/readme/')) {
    throw new Error(`README asset must stay inside assets/readme: ${rawPath}`);
  }
  return resolved.fullPath;
}
const required = [
  'hero-desktop-en.png',
  'hero-desktop-zh.png',
  'comparison-en.png',
  'comparison-zh.png',
  'state-matrix-en.png',
  'state-matrix-zh.png',
  'mobile-hero-en.png',
  'mobile-hero-zh.png',
  'motion-lab-en.gif',
  'motion-lab-zh.gif',
];

function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

function dimensions(buffer, kind) {
  if (kind === 'png') {
    const png = PNG.sync.read(buffer);
    return { width: png.width, height: png.height };
  }
  return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
}

async function main() {
  const manifest = JSON.parse(await readFile(join(assetDirectory, 'manifest.json'), 'utf8'));
  const tokenContract = JSON.parse(await readFile(join(projectRoot, 'tokens', 'ui-craft.tokens.json'), 'utf8'));
  const expectedTokenHash = sha256(Buffer.from(JSON.stringify(tokenContract)));
  const failures = [];
  if (manifest.tokenHash !== expectedTokenHash) failures.push('manifest tokenHash does not match tokens/ui-craft.tokens.json');
  if (JSON.stringify(manifest.locales) !== JSON.stringify(['en', 'zh'])) failures.push('manifest locales must be en and zh');

  const names = new Set(manifest.assets.map(asset => asset.name));
  for (const name of required) {
    if (!names.has(name)) failures.push(`missing manifest entry: ${name}`);
  }

  for (const asset of manifest.assets) {
    const path = resolveAssetPath(asset.path);
    try {
      const info = await stat(path);
      const buffer = await readFile(path);
      const actual = dimensions(buffer, asset.kind);
      if (info.size !== asset.bytes) failures.push(`${asset.name}: byte size mismatch`);
      if (sha256(buffer) !== asset.sha256) failures.push(`${asset.name}: sha256 mismatch`);
      if (actual.width !== asset.width || actual.height !== asset.height) failures.push(`${asset.name}: dimensions mismatch`);
      if (info.size < 5000) failures.push(`${asset.name}: unexpectedly small`);
      if (!asset.nonBlank) failures.push(`${asset.name}: not marked non-blank`);
    } catch (error) {
      failures.push(`${asset.name}: ${error.message}`);
    }
  }

  if (failures.length) {
    console.error(`README asset verification failed:\n- ${failures.join('\n- ')}`);
    process.exitCode = 1;
    return;
  }
  console.log(`README asset verification passed: ${manifest.assets.length} assets, token hash current.`);
}

await main();
