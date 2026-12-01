import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const CHANGELOG_DIR = join(ROOT, 'public', 'docs', 'changelog');
const SOURCE_PATH = join(CHANGELOG_DIR, 'source.md');
const OUT_DIR = join(CHANGELOG_DIR, 'versions');

function isPreRelease(version) {
  return version.includes('-') || version.includes('beta') || version.includes('alpha') || version.includes('rc');
}

function extractSummary(body) {
  const firstBullet = body.match(/^-\s+\*\*(.+?)\*\*/m);
  if (firstBullet) {
    return firstBullet[1].replace(/\s+/g, ' ').trim();
  }
  const firstLine = body
    .split('\n')
    .map((line) => line.trim())
    .find((line) => line.length > 0 && !line.startsWith('#'));
  return firstLine ? firstLine.replace(/^[-*>\s]+/, '').slice(0, 140) : '';
}

function main() {
  let raw;
  try {
    raw = readFileSync(SOURCE_PATH, 'utf8');
  } catch (err) {
    console.error(`[split-changelog] Cannot read ${SOURCE_PATH}: ${err.message}`);
    process.exit(1);
  }

  // Matches headings like: ## v3.2.5 - 2026-11-30  or  ## [3.2.5] - 2026-11-30
  const versionRegex = /^##\s+\[?v?([^\s\]]+)\]?\s*[-–—]\s*(\d{4}-\d{2}-\d{2})\s*$/gm;
  const matches = [];
  let match;
  while ((match = versionRegex.exec(raw)) !== null) {
    matches.push({ index: match.index, version: match[1], date: match[2] });
  }

  if (matches.length === 0) {
    console.warn(`[split-changelog] No version headings found in ${SOURCE_PATH}`);
    return;
  }

  rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });

  const entries = [];
  const seen = new Set();

  for (let i = 0; i < matches.length; i++) {
    const { version, date, index } = matches[i];
    if (seen.has(version)) continue;
    seen.add(version);

    const end = i + 1 < matches.length ? matches[i + 1].index : raw.length;
    const block = raw.slice(index, end).trimEnd() + '\n';
    const headingEnd = block.indexOf('\n');
    const body = headingEnd >= 0 ? block.slice(headingEnd + 1).replace(/^\s*\n/, '') : '';

    writeFileSync(join(OUT_DIR, `${version}.md`), block);
    entries.push({
      version,
      date,
      isPreRelease: isPreRelease(version),
      summary: extractSummary(body),
    });
  }

  writeFileSync(
    join(OUT_DIR, 'index.json'),
    JSON.stringify({ latest: entries[0]?.version ?? null, total: entries.length, versions: entries }, null, 2) + '\n',
  );

  console.log(`[split-changelog] Wrote ${entries.length} release files + index.json (latest: v${entries[0]?.version})`);
}

main();
