import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';

const EXTS = new Set(['.tsx', '.jsx', '.html', '.htm', '.css']);
const SKIP = new Set(['node_modules', '.git', '.next', 'dist', 'build']);

export function lintSource(source, filePath = 'input.tsx') {
  const issues = [];
  const ext = extname(filePath).toLowerCase();

  if (ext === '.tsx' || ext === '.jsx' || ext === '.html' || ext === '.htm') {
    for (const m of source.matchAll(/<img\b([^>]*)>/gi)) {
      if (!/\balt\s*=/i.test(m[1])) {
        issues.push({ rule: 'img-alt', severity: 'error', message: '<img> element is missing an alt attribute' });
      }
    }

    for (const m of source.matchAll(/<div\b([^>]*\bonClick\s*=[^>]*)>/gi)) {
      if (!/\brole\s*=/i.test(m[1])) {
        issues.push({
          rule: 'no-clickable-div',
          severity: 'warning',
          message: 'Clickable <div> missing semantic role/keyboard support; prefer <button>',
        });
      }
    }

    if (/outline-none\b/.test(source) && !/focus-visible:/.test(source)) {
      issues.push({
        rule: 'focus-visible',
        severity: 'error',
        message: 'outline-none used without a focus-visible: indicator',
      });
    }

    if (/\btransition-all\b/.test(source)) {
      issues.push({
        rule: 'no-transition-all',
        severity: 'warning',
        message: 'Prefer explicit transitions (transition-colors, transition-transform) over transition-all',
      });
    }

    const arbitraryHex = source.match(/(?:bg|text|border)-\[#[0-9a-fA-F]{3,8}\]/g);
    if (arbitraryHex && arbitraryHex.length > 0) {
      issues.push({
        rule: 'prefer-theme-tokens',
        severity: 'warning',
        message: `Found ${arbitraryHex.length} arbitrary hex Tailwind class(es); prefer CSS variables/theme tokens`,
      });
    }
  }

  if ((ext === '.html' || ext === '.htm') && /<head\b/i.test(source) && !/name\s*=\s*["']viewport["']/i.test(source)) {
    issues.push({
      rule: 'meta-viewport',
      severity: 'error',
      message: 'HTML document <head> is missing <meta name="viewport">',
    });
  }

  return issues;
}

export async function lintPath(targetPath) {
  const info = await stat(targetPath);
  const files = [];

  if (info.isFile()) {
    files.push(targetPath);
  } else {
    async function walk(dir) {
      const entries = await readdir(dir, { withFileTypes: true });
      for (const e of entries) {
        if (e.isDirectory()) {
          if (!SKIP.has(e.name)) await walk(join(dir, e.name));
        } else if (e.isFile() && EXTS.has(extname(e.name).toLowerCase())) {
          files.push(join(dir, e.name));
        }
      }
    }
    await walk(targetPath);
  }

  const results = [];
  let errors = 0;
  let warnings = 0;

  for (const file of files.sort()) {
    const content = await readFile(file, 'utf8');
    const issues = lintSource(content, file);
    for (const issue of issues) {
      if (issue.severity === 'error') errors += 1;
      else warnings += 1;
    }
    if (issues.length > 0) {
      results.push({
        file: info.isDirectory() ? relative(targetPath, file) || file : file,
        issues,
      });
    }
  }

  return {
    ok: errors === 0,
    filesScanned: files.length,
    errors,
    warnings,
    results,
  };
}
