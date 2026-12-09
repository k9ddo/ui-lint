#!/usr/bin/env node
import { lintPath } from '../src/index.js';

const args = process.argv.slice(2);
const json = args.includes('--json');
const strict = args.includes('--strict');
const target = args.find((a) => !a.startsWith('-')) || '.';

try {
  const report = await lintPath(target);
  if (json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`ui-lint: scanned ${report.filesScanned} file(s) — ${report.errors} error(s), ${report.warnings} warning(s)`);
    for (const item of report.results) {
      console.log(`\n${item.file}`);
      for (const issue of item.issues) {
        console.log(`  [${issue.severity}] (${issue.rule}) ${issue.message}`);
      }
    }
  }
  const ok = report.ok && (!strict || report.warnings === 0);
  process.exit(ok ? 0 : 1);
} catch (err) {
  console.error(`ui-lint failed: ${err.message}`);
  process.exit(2);
}
