#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const auditCli = join(projectRoot, 'scripts', 'ui-craft-audit.mjs');
const config = join(projectRoot, 'tokens', 'ui-craft.tokens.json');
const reportDirectory = join(projectRoot, 'reports');
const beforeReportPath = join(reportDirectory, 'showcase-before.json');
const afterReportPath = join(reportDirectory, 'showcase-after.json');
const summaryPath = join(reportDirectory, 'showcase-audit-summary.json');
const showcaseSummaryPath = join(projectRoot, 'showcase', 'src', 'generated', 'audit-summary.json');

function runAudit(args) {
  const result = spawnSync(process.execPath, [auditCli, ...args], {
    cwd: projectRoot,
    encoding: 'utf8',
  });
  return result;
}

function total(report) {
  return report.summary.errors + report.summary.warnings;
}

async function main() {
  const writeSummary = process.argv.includes('--write-summary');
  await mkdir(reportDirectory, { recursive: true });

  const beforeResult = runAudit([
    'showcase/src/comparator/before-fixtures',
    '--config', config,
    '--format', 'json',
    '--report', beforeReportPath,
    '--fail-on', 'never',
  ]);
  const afterResult = runAudit([
    'showcase/src',
    '--config', config,
    '--exclude-prefix', 'comparator/before-fixtures',
    '--format', 'json',
    '--report', afterReportPath,
    '--fail-on', 'error',
  ]);

  if (!beforeResult.stdout || !afterResult.stdout) {
    if (beforeResult.stderr) process.stderr.write(beforeResult.stderr);
    if (afterResult.stderr) process.stderr.write(afterResult.stderr);
    process.exitCode = 1;
    return;
  }

  const before = JSON.parse(await readFile(beforeReportPath, 'utf8'));
  const after = JSON.parse(await readFile(afterReportPath, 'utf8'));
  const summary = {
    contractVersion: after.contractVersion,
    before: {
      errors: before.summary.errors,
      warnings: before.summary.warnings,
      total: total(before),
    },
    after: {
      errors: after.summary.errors,
      warnings: after.summary.warnings,
      total: total(after),
    },
    improvement: total(before) - total(after),
    headline: `Before ${total(before)} violations -> After ${total(after)} violations`,
    generatedFrom: {
      before: 'showcase/src/comparator/before-fixtures',
      after: 'showcase/src excluding comparator/before-fixtures',
    },
  };
  const serialized = `${JSON.stringify(summary, null, 2)}\n`;
  await writeFile(summaryPath, serialized, 'utf8');
  if (writeSummary) await writeFile(showcaseSummaryPath, serialized, 'utf8');

  console.log(summary.headline);
  console.log(`Before: ${summary.before.errors} errors, ${summary.before.warnings} warnings`);
  console.log(`After: ${summary.after.errors} errors, ${summary.after.warnings} warnings`);
  if (afterResult.status !== 0) process.exitCode = afterResult.status ?? 1;
}

await main();
