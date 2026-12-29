#!/usr/bin/env node
/* ui-craft-audit-disable */
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const TOOL_VERSION = '2.0.0';
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDirectory, '..');
const defaultConfigPath = join(projectRoot, 'tokens', 'ui-craft.tokens.json');
const supportedExtensions = new Set([
  '.css', '.scss', '.sass', '.less', '.html', '.vue', '.svelte',
  '.js', '.jsx', '.mjs', '.cjs', '.ts', '.tsx',
]);
const ignoredDirectories = new Set([
  '.git', 'node_modules', 'dist', 'build', 'coverage', 'reports', 'tokens/generated',
]);
const ignoredFiles = new Set(['package-lock.json', 'npm-shrinkwrap.json']);

function usage() {
  return `Usage: ui-craft-audit [path] [options]

Options:
  --config <path>          Token contract path
  --exclude-prefix <path>  Exclude a path prefix; repeatable
  --format <human|json|markdown>  Output format
  --report <path>          Write the selected format to a file
  --fail-on <error|warn|never>
  --quiet                  Suppress human output when writing a report
  --help                    Show this help
`;
}

function parseArguments(argv) {
  const options = {
    root: '.',
    config: defaultConfigPath,
    excludePrefixes: [],
    format: 'human',
    report: null,
    failOn: 'error',
    quiet: false,
    help: false,
  };
  let hasRoot = false;
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (['--config', '--exclude-prefix', '--format', '--report', '--fail-on'].includes(argument)
        && (!argv[index + 1] || argv[index + 1].startsWith('--'))) {
      throw new Error(`Missing value for ${argument}`);
    }
    if (argument === '--help' || argument === '-h') options.help = true;
    else if (argument === '--quiet') options.quiet = true;
    else if (argument === '--config') options.config = argv[++index];
    else if (argument === '--exclude-prefix') options.excludePrefixes.push(argv[++index] ?? '');
    else if (argument === '--format') options.format = argv[++index] ?? 'human';
    else if (argument === '--report') options.report = argv[++index];
    else if (argument === '--fail-on') options.failOn = argv[++index] ?? 'error';
    else if (argument.startsWith('-')) throw new Error(`Unknown option: ${argument}`);
    else if (hasRoot) throw new Error('Pass one source path at a time.');
    else {
      options.root = argument;
      hasRoot = true;
    }
  }
  if (!['human', 'json', 'markdown'].includes(options.format)) throw new Error(`Unsupported format: ${options.format}`);
  if (!['error', 'warn', 'never'].includes(options.failOn)) throw new Error(`Unsupported fail-on value: ${options.failOn}`);
  return options;
}

function normalizePath(value) {
  return value.split(sep).join('/');
}

function lineNumber(source, index) {
  return source.slice(0, index).split('\n').length;
}

function firstMatch(source, expression) {
  const match = expression.exec(source);
  return match ? { index: match.index, value: match[0] } : null;
}

function firstCapture(source, expression) {
  const match = expression.exec(source);
  const captured = match?.slice(1).find(value => value !== undefined);
  return match ? { index: match.index, value: captured ?? match[0] } : null;
}

function validateContract(contract) {
  const radius = contract.shared.radius;
  const outer = Number.parseFloat(radius['concentric-outer']);
  const mid = Number.parseFloat(radius['concentric-mid']);
  const inner = Number.parseFloat(radius['concentric-inner']);
  const outerPadding = Number.parseFloat(radius['nest-padding-outer']);
  const innerPadding = Number.parseFloat(radius['nest-padding-inner']);
  if (outer !== mid + outerPadding || mid !== inner + innerPadding) {
    throw new Error('Invalid concentric radius contract: R_outer = R_inner + padding must hold at every nesting level.');
  }
  for (const theme of ['light', 'dark']) {
    for (const preset of ['dawn', 'aurora', 'graphite']) {
      if (!contract.themes[theme]?.ambient?.[preset]) {
        throw new Error(`Token contract is missing ${theme}/${preset} ambient values.`);
      }
    }
  }
}

function isSuppressed(source) {
  return /ui-craft-audit-disable\b/.test(source.slice(0, 500));
}

export function auditSource(source, filePath = 'memory.tsx', options = {}) {
  if (isSuppressed(source)) return [];
  const findings = [];
  const add = (level, code, message, index = 0) => findings.push({
    level,
    code,
    message,
    file: filePath,
    line: lineNumber(source, index),
  });
  const tokenSource = options.tokenSource === true;
  const styleSource = /\.(css|scss|sass|less|html|vue|svelte)$/i.test(filePath);
  const motion = firstMatch(source, /\btransition(?:-property)?\s*:|\banimation\s*:|@keyframes\b|\btransition\s*=[^>]/i);
  const hasInteractiveElement = /<button\b|<input\b|<select\b|<textarea\b|role=["'](?:button|dialog|slider|switch)["']|\btabIndex\s*=/i.test(source);

  const removedFocus = firstMatch(source, /\boutline\s*:\s*(?:none|0)\s*(?:!important)?\s*;/i);
  if (removedFocus && !/:focus-visible\b|:focus-within\b/i.test(source)) {
    add('error', 'focus-removed', 'Focus outline is removed without an equivalent focus-visible treatment.', removedFocus.index);
  }

  if (styleSource && hasInteractiveElement && !/:focus-visible\b|:focus-within\b/i.test(source)) {
    add('warn', 'focus-visibility', 'Interactive code has no explicit focus-visible or focus-within treatment.');
  }

  if (motion && styleSource && !/prefers-reduced-motion\s*:/i.test(source)) {
    add('error', 'reduced-motion', 'Motion is present without a prefers-reduced-motion fallback.', motion.index);
  }

  const transitionAll = firstMatch(source, /\btransition\s*:\s*all\b/i);
  if (transitionAll) {
    add('error', 'transition-all', 'Replace all with the specific properties that should animate.', transitionAll.index);
  }

  const perspectiveTransform = firstMatch(
    source,
    /transform\s*:[^;{}]*(?:perspective\s*\([^)]*\)[^;{}]*rotate[XY]\s*\(|rotate[XY]\s*\([^)]*\)[^;{}]*perspective\s*\()/i,
  );
  if (perspectiveTransform) {
    add('error', 'three-d-text-transform', 'Do not use perspective rotation on text or product surfaces; keep content orthogonally aligned.', perspectiveTransform.index);
  }

  const layoutTransition = firstMatch(
    source,
    /\btransition(?:-property)?\s*:[^;{}]*\b(?:left|top|right|bottom|width|height|margin|padding)\b/i,
  );
  if (layoutTransition) {
    add('error', 'layout-transition', 'Animatable layout properties must use transform or a stable container-query calculation.', layoutTransition.index);
  }

  const hover = firstMatch(source, /:hover\b|(?:^|[\s"'`{,;])hover\s*:/im);
  const pointerGate = /@media\s*\(\s*hover\s*:\s*hover\s*\)\s*and\s*\(\s*pointer\s*:\s*fine\s*\)/i.test(source);
  if (hover && !pointerGate) {
    add('error', 'ungated-hover', 'Use a media query for devices with hover and a fine pointer.', hover.index);
  }

  if (/backdrop-filter\s*:/i.test(source) && !/@supports[^{}]*backdrop-filter/i.test(source)) {
    add('warn', 'backdrop-no-fallback', 'Backdrop filtering needs a documented solid-color @supports fallback.');
  }

  if (/:lang\(\s*zh\s*\)/i.test(source)) {
    if (!/--uc-typography-display-hero-line-zh/i.test(source) || !/--uc-typography-display-hero-tracking-zh/i.test(source)) {
      add('error', 'chinese-display-typography', 'Chinese display typography must bind the registered :lang(zh) line-height and tracking tokens.');
    }
    if (!/--uc-typography-body-line-zh/i.test(source) || !/--uc-typography-word-break-zh/i.test(source)) {
      add('error', 'chinese-body-typography', 'Chinese body typography must bind the registered line-height and word-break tokens.');
    }
  }

  if (/<feTurbulence\b/i.test(source)) {
    add('error', 'dynamic-svg-noise', 'Use the static tiled noise Data URI instead of runtime feTurbulence.');
  }

  if (/@keyframes\s+ambient-/i.test(source) && !/data-ui-craft-capture/i.test(source)) {
    add('error', 'capture-freeze', 'Ambient motion must expose a capture-mode freeze path.');
  }

  if (!tokenSource) {
    const color = firstMatch(source, /#[0-9a-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\([^)]*\)/i);
    if (color) add('error', 'token-literal-color', 'Use a semantic UI Craft color token instead of a color literal.', color.index);

    const radius = firstCapture(
      source,
      /border-radius\s*:\s*([^;{}]+)|borderRadius\s*:\s*['"`]([^'"`]+)/i,
    );
    if (radius && !/^\s*(?:var|calc)\(/i.test(radius.value)) {
      add('error', 'token-literal-radius', 'Use a role-based radius token instead of a literal radius.', radius.index);
    }

    const spacing = firstCapture(
      source,
      /\b(?:margin|padding)(?:-[a-z]+)?\s*:\s*([^;{}]+)|\bgap\s*:\s*([^;{}]+)/i,
    );
    if (spacing && !/^\s*(?:0(?:px)?|auto|var\(|calc\(|min\(|max\(|clamp\()/i.test(spacing.value)) {
      add('error', 'token-literal-spacing', 'Use a registered spacing token instead of a literal spacing value.', spacing.index);
    }

    const duration = firstMatch(source, /(?:transition|animation)[^;{}]*\b\d+(?:\.\d+)?m?s\b/i);
    if (duration) add('error', 'token-literal-duration', 'Use a motion duration token instead of a literal duration.', duration.index);

    const easing = firstMatch(source, /\bcubic-bezier\s*\([^)]*\)/i);
    if (easing) add('error', 'token-literal-easing', 'Use a motion easing token instead of a literal easing curve.', easing.index);
  }

  return findings;
}

async function collectFiles(root, excludePrefixes) {
  const files = [];
  async function walk(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    entries.sort((left, right) => left.name.localeCompare(right.name));
    for (const entry of entries) {
      const path = join(directory, entry.name);
      const relativePath = normalizePath(relative(root, path));
      if (excludePrefixes.some(prefix => relativePath === prefix || relativePath.startsWith(`${prefix}/`))) continue;
      if (relativePath === 'tokens/generated' || relativePath.startsWith('tokens/generated/')) continue;
      if (entry.isDirectory()) {
        if (ignoredDirectories.has(entry.name)) continue;
        await walk(path);
      } else if (entry.isFile() && supportedExtensions.has(extname(entry.name).toLowerCase())) {
        if (!ignoredFiles.has(entry.name)) files.push(path);
      }
    }
  }
  await walk(root);
  return files;
}

function failsThreshold({ errors, warnings }, failOn) {
  return failOn !== 'never' && (errors > 0 || (failOn === 'warn' && warnings > 0));
}

// Keep each finding on one row, even for filenames containing Markdown syntax.
function codeCell(text) {
  const escaped = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('|', '&#124;').replaceAll('`', '&#96;').replace(/[\r\n]/g, ' ');
  return `<code>${escaped}</code>`;
}

function renderMarkdown({ summary, findings }) {
  const lines = [
    '### UI Craft audit', '',
    `Files **${summary.files}** · Errors **${summary.errors}** · Warnings **${summary.warnings}**`, '',
  ];
  if (findings.length) {
    lines.push('| Level | Source | Rule | Review |', '| --- | --- | --- | --- |');
    for (const { level, file, line, code, message } of findings) {
      lines.push(`| ${level} | ${codeCell(file + ':' + line)} | \`${code}\` | ${message} |`);
    }
  }
  return lines.join('\n') + '\n';
}

function renderHuman(report, failOn) {
  const lines = [];
  for (const finding of report.findings) {
    lines.push(`${finding.level.toUpperCase()} ${finding.code} ${finding.file}:${finding.line}`);
    lines.push(`  ${finding.message}`);
  }
  const status = failOn === 'never' ? 'REPORT' : failsThreshold(report.summary, failOn) ? 'FAILED' : 'PASSED';
  lines.push(`UI craft audit ${status}: ${report.summary.files} files checked, ${report.summary.errors} errors, ${report.summary.warnings} warnings.`);
  return `${lines.join('\n')}\n`;
}

async function main(argv = process.argv.slice(2)) {
  const options = parseArguments(argv);
  if (options.help) {
    console.log(usage());
    return;
  }
  const root = resolve(options.root);
  const configPath = resolve(options.config);
  const config = JSON.parse(await readFile(configPath, 'utf8'));
  validateContract(config);
  const rootInfo = await stat(root);
  const excludePrefixes = options.excludePrefixes.map(normalizePath).filter(Boolean);
  const files = rootInfo.isDirectory() ? await collectFiles(root, excludePrefixes) : [root];
  if (!files.length) throw new Error('No supported files found. Check the source path and exclusions.');
  const findings = [];

  for (const file of files) {
    const source = await readFile(file, 'utf8');
    const relativePath = normalizePath(relative(root, file));
    const tokenSource = normalizePath(file).includes('tokens/generated/');
    findings.push(...auditSource(source, relativePath || basename(file), { tokenSource }));
  }

  findings.sort((left, right) =>
    left.file.localeCompare(right.file) || left.line - right.line || left.code.localeCompare(right.code));
  const report = {
    tool: 'ui-craft-audit',
    toolVersion: TOOL_VERSION,
    contractVersion: config.meta?.version ?? 'unknown',
    root: normalizePath(root),
    config: normalizePath(configPath),
    excludedPrefixes: excludePrefixes,
    summary: {
      files: files.length,
      errors: findings.filter(finding => finding.level === 'error').length,
      warnings: findings.filter(finding => finding.level === 'warn').length,
    },
    findings,
  };
  const serialized = options.format === 'json'
    ? `${JSON.stringify(report, null, 2)}\n`
    : options.format === 'markdown' ? renderMarkdown(report) : renderHuman(report, options.failOn);

  if (options.report) {
    const reportPath = resolve(options.report);
    await mkdir(dirname(reportPath), { recursive: true });
    await writeFile(reportPath, serialized, 'utf8');
  }
  if (!options.quiet || !options.report) process.stdout.write(serialized);

  if (failsThreshold(report.summary, options.failOn)) process.exitCode = 1;
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) {
  try {
    await main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
