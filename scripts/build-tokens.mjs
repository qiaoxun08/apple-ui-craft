#!/usr/bin/env node
import { readFile, realpath, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveConfinedPath } from './confined-path.mjs';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const generatedRoot = join(projectRoot, 'tokens', 'generated');
const contractPath = join(projectRoot, 'tokens', 'ui-craft.tokens.json');

function toKebab(value) {
  return value
    .replaceAll('_', '-')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
}

function assertSafeTokenPath(path) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path)) {
    throw new Error(`Unsafe generated token name: ${path}`);
  }
}

function assertSafeCssValue(path, value) {
  const text = String(value);
  if (/[\u0000-\u001f\u007f;{}]|\/\*|\*\//.test(text)) {
    throw new Error(`Unsafe CSS token value for ${path}.`);
  }
}

export function flatten(value, prefix = []) {
  const entries = [];
  const seen = new Set();
  const visit = (node, currentPrefix) => {
    for (const [key, entry] of Object.entries(node)) {
      const nextPrefix = [...currentPrefix, toKebab(key)];
      if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
        visit(entry, nextPrefix);
        continue;
      }
      const path = nextPrefix.join('-');
      if (seen.has(path)) throw new Error(`Duplicate generated token path: ${path}`);
      seen.add(path);
      assertSafeTokenPath(path);
      assertSafeCssValue(path, entry);
      entries.push([path, String(entry)]);
    }
  };
  visit(value, prefix);
  return entries;
}

function cssVariables(entries, indent = '  ') {
  return entries.map(([key, value]) => `${indent}--uc-${key}: ${value};`).join('\n');
}

function tokenPaths(value, prefix = []) {
  return Object.entries(value).flatMap(([key, entry]) => {
    const path = [...prefix, key];
    if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      return tokenPaths(entry, path);
    }
    return [path.join('.')];
  });
}

function pixels(value) {
  return Number.parseFloat(value);
}

export function resolveOutputPath(rawPath) {
  if (typeof rawPath !== 'string' || !rawPath.trim()) throw new Error('Token output path must be a non-empty string.');
  const projectRelative = relative(generatedRoot, resolve(projectRoot, rawPath));
  return resolveConfinedPath(generatedRoot, projectRelative).fullPath;
}

export function validateContract(contract) {
  const radius = contract.shared.radius;
  const outer = pixels(radius['concentric-outer']);
  const mid = pixels(radius['concentric-mid']);
  const inner = pixels(radius['concentric-inner']);
  const outerPadding = pixels(radius['nest-padding-outer']);
  const innerPadding = pixels(radius['nest-padding-inner']);
  if (outer !== mid + outerPadding) {
    throw new Error('Concentric radius contract must satisfy outer = mid + outer padding.');
  }
  if (mid !== inner + innerPadding) {
    throw new Error('Concentric radius contract must satisfy mid = inner + inner padding.');
  }
  for (const theme of ['light', 'dark']) {
    for (const preset of ['dawn', 'aurora', 'graphite']) {
      if (!contract.themes[theme]?.ambient?.[preset]) {
        throw new Error(`Missing ${theme} recipe for ambient preset ${preset}.`);
      }
    }
  }
  flatten(contract.shared);
  flatten(contract.themes.light);
  flatten(contract.themes.dark);
  resolveOutputPath(contract.meta.cssOutput);
  resolveOutputPath(contract.meta.typesOutput);
}

export function buildCss(contract) {
  const shared = flatten(contract.shared);
  const light = flatten(contract.themes.light);
  const dark = flatten(contract.themes.dark);
  return `/* Generated from tokens/ui-craft.tokens.json. Do not edit manually. */
:root {
${cssVariables(shared)}
}

:root,
[data-ui-craft-theme='light'] {
${cssVariables(light)}
}

[data-ui-craft-theme='dark'] {
${cssVariables(dark)}
}
`;
}

export function buildTypes(contract) {
  const tokenUnion = [...new Set([
    ...tokenPaths(contract.shared),
    ...tokenPaths(contract.themes.light),
    ...tokenPaths(contract.themes.dark),
  ])]
    .sort()
    .map(path => `  | '${path}'`)
    .join('\n');
  return `/* Generated from tokens/ui-craft.tokens.json. Do not edit manually. */
export type UiCraftTheme = 'light' | 'dark';

export type UiCraftTokenPath =
${tokenUnion};

export declare const uiCraftContractName: '${contract.meta.name}';
export declare const uiCraftContractVersion: '${contract.meta.version}';
`;
}

async function readGenerated(path) {
  try {
    return await readFile(path, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

export async function main() {
  const check = process.argv.includes('--check');
  const contract = JSON.parse(await readFile(contractPath, 'utf8'));
  validateContract(contract);
  const outputs = [
    [resolveOutputPath(contract.meta.cssOutput), buildCss(contract)],
    [resolveOutputPath(contract.meta.typesOutput), buildTypes(contract)],
  ];

  await realpath(generatedRoot);
  const stale = [];
  for (const [path, expected] of outputs) {
    const current = await readGenerated(path);
    if (current === expected) continue;
    if (check) stale.push(path);
    else await writeFile(path, expected, 'utf8');
  }

  if (stale.length) {
    console.error(`Token outputs are stale: ${stale.join(', ')}`);
    process.exitCode = 1;
    return;
  }
  console.log(check ? 'Token outputs match the contract.' : 'Token outputs generated.');
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) await main();
