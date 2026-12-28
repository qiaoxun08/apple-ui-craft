#!/usr/bin/env node
import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const extensions = new Set(['.css', '.scss', '.ts', '.tsx', '.js', '.jsx']);

export function auditSource(source) {
  const findings = [];
  const add = (level, code, message) => findings.push({ level, code, message });

  if (!/:focus-visible|:focus-within/i.test(source)) {
    add('warn', 'focus-visibility', 'No explicit focus-visible or focus-within treatment found.');
  }
  if (!/prefers-reduced-motion/i.test(source)) {
    add('warn', 'reduced-motion', 'No reduced-motion behavior found.');
  }
  if (/backdrop-filter\s*:/i.test(source) && !/@supports/i.test(source)) {
    add('warn', 'material-fallback', 'Backdrop filtering has no documented @supports fallback.');
  }

  if (/transition\s*:\s*all\b/i.test(source)) {
    add('warn', 'transition-all', 'Avoid transition: all; animate intentional properties such as transform and opacity.');
  }

  if (/:hover\b/i.test(source) && !/@media\s*\(\s*hover\s*:\s*hover\s*\)\s*and\s*\(\s*pointer\s*:\s*fine\s*\)/i.test(source)) {
    add('warn', 'pointer-gating', 'Hover styling is not gated to fine-pointer devices.');
  }

  if (/rounded-\[\s*\d+(?:\.\d+)?px\s*\]|borderRadius\s*:\s*["']?\d+(?:\.\d+)?px/i.test(source)) {
    add('warn', 'arbitrary-radius', 'Arbitrary pixel radius found; use the documented radius scale or explain the exception.');
  }

  if (/scrollbar-(?:width|color)\s*:/i.test(source) && !/@supports\s+not\s+selector\s*\(\s*::-webkit-scrollbar\s*\)/i.test(source)) {
    add('warn', 'scrollbar-compat', 'Scrollbar styling needs a Firefox-specific @supports fallback for WebKit compatibility.');
  }

  const radii = [...new Set((source.match(/border-radius\s*:\s*[^;]+/gi) ?? []).map((value) => value.toLowerCase()))];
  if (radii.length > 8) {
    add('warn', 'radius-entropy', 'Many distinct border-radius declarations; consolidate the radius scale.');
  }

  const shadows = source.match(/box-shadow\s*:/gi) ?? [];
  if (shadows.length > 10) {
    add('warn', 'elevation-entropy', 'Many box-shadow declarations; verify an intentional elevation system.');
  }

  if (/outline\s*:\s*(?:none|0)\s*;/i.test(source) && !/:focus-visible/i.test(source)) {
    add('error', 'focus-removed', 'Focus outline is removed without an equivalent focus-visible treatment.');
  }

  return findings;
}

async function collect(root) {
  const files = [];
  async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (['node_modules', '.git', 'dist', 'coverage'].includes(entry.name)) continue;
      const path = join(directory, entry.name);
      if (entry.isDirectory()) await walk(path);
      else if (extensions.has(extname(entry.name).toLowerCase())) files.push(path);
    }
  }
  await walk(root);
  return files;
}

async function main() {
  const root = resolve(process.argv[2] ?? '.');
  const info = await stat(root);
  const files = info.isDirectory() ? await collect(root) : [root];
  const findings = [];
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    for (const finding of auditSource(source)) findings.push({ ...finding, file });
  }

  if (!findings.length) {
    console.log(`UI craft audit passed: ${files.length} files checked.`);
    return;
  }

  for (const finding of findings) {
    console.log(`${finding.level.toUpperCase()} ${finding.code} ${finding.file}`);
    console.log(`  ${finding.message}`);
  }
  if (findings.some((finding) => finding.level === 'error')) process.exitCode = 1;
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
