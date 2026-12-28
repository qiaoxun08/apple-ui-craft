#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contractPath = join(projectRoot, 'tokens', 'ui-craft.tokens.json');

function toKebab(value) {
  return value
    .replaceAll('_', '-')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
}

function flatten(value, prefix = []) {
  return Object.entries(value).flatMap(([key, entry]) => {
    const nextPrefix = [...prefix, toKebab(key)];
    if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      return flatten(entry, nextPrefix);
    }
    return [[nextPrefix.join('-'), String(entry)]];
  });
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

function buildCss(contract) {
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

function buildTypes(contract) {
  const sharedPaths = tokenPaths(contract.shared);
  const themePaths = tokenPaths(contract.themes.light);
  const tokenUnion = [...new Set([...sharedPaths, ...themePaths])]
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

async function main() {
  const check = process.argv.includes('--check');
  const contract = JSON.parse(await readFile(contractPath, 'utf8'));
  const outputs = [
    [join(projectRoot, contract.meta.cssOutput), buildCss(contract)],
    [join(projectRoot, contract.meta.typesOutput), buildTypes(contract)],
  ];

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

await main();
