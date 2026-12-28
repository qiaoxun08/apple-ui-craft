#!/usr/bin/env node
/* ui-craft-audit-disable */
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const TOOL_VERSION = '1.0.0';
const ignoredDirectories = new Set([
  '.git', 'node_modules', 'dist', 'build', 'coverage', 'reports',
]);
const ignoredFiles = new Set([
  'package-lock.json', 'npm-shrinkwrap.json', 'security-scan.mjs',
]);
const ignoredExtensions = new Set([
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.ico', '.woff', '.woff2',
  '.ttf', '.otf', '.mp4', '.webm', '.zip', '.gz', '.pdf',
]);

const rules = [
  {
    code: 'private-key',
    level: 'error',
    message: 'Private key material must never be committed.',
    pattern: /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/i,
  },
  {
    code: 'aws-access-key',
    level: 'error',
    message: 'AWS access key shape detected.',
    pattern: /\bAKIA[0-9A-Z]{16}\b/,
  },
  {
    code: 'github-token',
    level: 'error',
    message: 'GitHub token shape detected.',
    pattern: /\bgh[pousr]_[A-Za-z0-9]{36,}\b/,
  },
  {
    code: 'api-token',
    level: 'error',
    message: 'High-confidence API token shape detected.',
    pattern: /\bsk-[A-Za-z0-9_-]{20,}\b/,
  },
  {
    code: 'bearer-token',
    level: 'error',
    message: 'Bearer credential literal detected.',
    pattern: /\bBearer\s+[A-Za-z0-9._~+/-]{20,}=*/i,
  },
  {
    code: 'credential-assignment',
    level: 'error',
    message: 'Hardcoded credential assignment detected.',
    pattern: /(?:api[_-]?key|access[_-]?token|client[_-]?secret|password|passwd)\s*[:=]\s*["'][^"']{8,}["']/i,
  },
  {
    code: 'personal-email',
    level: 'warn',
    message: 'Non-example email address detected.',
    pattern: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
    allow: match => /@(?:example\.(?:com|org|net)|example\.invalid|users\.noreply\.github\.com)$/i.test(match),
  },
  {
    code: 'local-absolute-path',
    level: 'error',
    message: 'Machine-specific absolute path detected.',
    pattern: /(?:\/Users\/[^\s"']+|[A-Z]:\\Users\\[^\s"']+)/i,
  },
  {
    code: 'private-identity',
    level: 'error',
    message: 'Private identity or project marker detected.',
    pattern: /寻桥|郑明康|xunqiao/i,
  },
  {
    code: 'private-domain',
    level: 'error',
    message: 'Known private domain or service marker detected.',
    pattern: /mt512|qzz\.io|goose\.cc\.cd/i,
  },
];

function usage() {
  return `Usage: security-scan [path] [options]

Options:
  --format <human|json>  Output format
  --report <path>        Write the selected format to a file
  --fail-on <error|warn|never>
  --quiet                Suppress human output when writing a report
  --help                 Show this help
`;
}

function parseArguments(argv) {
  const options = {
    root: '.',
    format: 'human',
    report: null,
    failOn: 'error',
    quiet: false,
    help: false,
  };
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--help' || argument === '-h') options.help = true;
    else if (argument === '--quiet') options.quiet = true;
    else if (argument === '--format') options.format = argv[++index] ?? 'human';
    else if (argument === '--report') options.report = argv[++index];
    else if (argument === '--fail-on') options.failOn = argv[++index] ?? 'error';
    else if (argument.startsWith('--')) throw new Error(`Unknown option: ${argument}`);
    else options.root = argument;
  }
  if (!['human', 'json'].includes(options.format)) throw new Error(`Unsupported format: ${options.format}`);
  if (!['error', 'warn', 'never'].includes(options.failOn)) throw new Error(`Unsupported fail-on value: ${options.failOn}`);
  return options;
}

function normalizePath(value) {
  return value.split(sep).join('/');
}

function lineNumber(source, index) {
  return source.slice(0, index).split('\n').length;
}

export function scanSource(source, filePath = 'memory.txt') {
  if (/security-scan-disable\b/.test(source.slice(0, 500))) return [];
  const findings = [];
  for (const rule of rules) {
    const expression = new RegExp(rule.pattern.source, `${rule.pattern.flags.includes('g') ? rule.pattern.flags : `${rule.pattern.flags}g`}`);
    for (const match of source.matchAll(expression)) {
      if (rule.allow?.(match[0])) continue;
      findings.push({
        level: rule.level,
        code: rule.code,
        message: rule.message,
        file: filePath,
        line: lineNumber(source, match.index),
        excerpt: '[redacted]',
      });
    }
  }
  return findings;
}

async function collectFiles(root) {
  const files = [];
  async function walk(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    entries.sort((left, right) => left.name.localeCompare(right.name));
    for (const entry of entries) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) {
        if (ignoredDirectories.has(entry.name)) continue;
        await walk(path);
      } else if (entry.isFile()) {
        if (ignoredFiles.has(entry.name) || ignoredExtensions.has(extname(entry.name).toLowerCase())) continue;
        files.push(path);
      }
    }
  }
  await walk(root);
  return files;
}

function renderHuman(report) {
  const lines = report.findings.map(finding =>
    `${finding.level.toUpperCase()} ${finding.code} ${finding.file}:${finding.line}\n  ${finding.message}`);
  const status = report.summary.errors > 0 ? 'FAILED' : 'PASSED';
  lines.push(`Security scan ${status}: ${report.summary.files} files checked, ${report.summary.errors} errors, ${report.summary.warnings} warnings.`);
  return `${lines.join('\n')}\n`;
}

async function main(argv = process.argv.slice(2)) {
  const options = parseArguments(argv);
  if (options.help) {
    console.log(usage());
    return;
  }
  const root = resolve(options.root);
  const rootInfo = await stat(root);
  const files = rootInfo.isDirectory() ? await collectFiles(root) : [root];
  const findings = [];
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    const relativePath = normalizePath(relative(root, file)) || normalizePath(file);
    findings.push(...scanSource(source, relativePath));
  }
  findings.sort((left, right) =>
    left.file.localeCompare(right.file) || left.line - right.line || left.code.localeCompare(right.code));

  const report = {
    tool: 'security-scan',
    toolVersion: TOOL_VERSION,
    root: normalizePath(root),
    summary: {
      files: files.length,
      errors: findings.filter(finding => finding.level === 'error').length,
      warnings: findings.filter(finding => finding.level === 'warn').length,
    },
    findings,
  };
  const serialized = options.format === 'json'
    ? `${JSON.stringify(report, null, 2)}\n`
    : renderHuman(report);
  if (options.report) {
    const reportPath = resolve(options.report);
    await mkdir(dirname(reportPath), { recursive: true });
    await writeFile(reportPath, serialized, 'utf8');
  }
  if (!options.quiet || !options.report) process.stdout.write(serialized);

  const shouldFail = options.failOn === 'never'
    || (options.failOn === 'error' && report.summary.errors > 0)
    || (options.failOn === 'warn' && report.summary.warnings > 0);
  if (shouldFail) process.exitCode = 1;
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) await main();
