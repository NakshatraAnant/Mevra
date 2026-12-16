// Ingest a batch of generated photographs into the fixed asset paths the site already reads.
// Usage: node tools/assets/ingest.mjs <unzipped batch folder>
// Verifies each file against the batch's manifest.csv (SHA-256), keeps the original PNG under
// source-assets/generated-2026-12/, backs up the render it replaces under source-assets/replaced-renders/,
// writes a 1200 px square WebP (downscale only, never upscaled), and updates docs/asset-manifest.json.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import sharp from 'sharp';
const ROOT = path.resolve(import.meta.dirname, '../..');
const batch = process.argv[2]; if (!batch) { console.error('Give the unzipped batch folder.'); process.exit(1); }
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/generated-photo-mapping.json'), 'utf8'));
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/asset-manifest.json'), 'utf8'));
const csv = Object.fromEntries(fs.readFileSync(path.join(batch, 'manifest.csv'), 'utf8').trim().split(/\r?\n/).slice(1).map(l => l.split(',')).map(c => [`${c[1]}/${c[0]}`, { w: +c[2], h: +c[3], sha: c[5] }]));
const SRC = '01_Individual_Images_Unmapped', KEEP = path.join(ROOT, 'source-assets/generated-2026-12'), BAK = path.join(ROOT, 'source-assets/replaced-renders');
fs.mkdirSync(KEEP, { recursive: true });
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const report = [];
for (const s of [...map.slots, ...map.unplaced]) {
  const f = path.join(batch, SRC, s.file); const ref = csv[`${SRC}/${s.file}`];
  if (!ref) throw new Error(`${s.file} is not in manifest.csv`); if (sha(f) !== ref.sha) throw new Error(`${s.file}: SHA-256 differs from manifest.csv`);
  const meta = await sharp(f).metadata(); if (meta.width !== ref.w || meta.height !== ref.h) throw new Error(`${s.file}: dimensions differ from manifest.csv`);
  fs.copyFileSync(f, path.join(KEEP, s.file));
  if (!s.target) { report.push({ ...s, status: 'kept, not placed' }); continue; }
  const fn = path.basename(s.target); const entry = man.find(m => m.filename === fn);
  if (!entry) throw new Error(`${fn} has no row in docs/asset-manifest.json`);
  const out = path.join(ROOT, 'public/assets/mevra', s.target); const bak = path.join(BAK, s.target);
  if (fs.existsSync(out) && !fs.existsSync(bak)) { fs.mkdirSync(path.dirname(bak), { recursive: true }); fs.copyFileSync(out, bak); }
  const side = Math.min(1200, meta.width, meta.height);
  const info = await sharp(f).rotate().toColourspace('srgb').resize(side, side, { fit: 'cover', withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(out);
  Object.assign(entry, { ratio: '1:1', generation: 'Generated (AI photograph, Dec 2026 batch)', approval: s.verify.startsWith('provisional') ? 'Provisional mapping; needs human check, then founder approval' : 'Pending founder approval', prompt_id: s.pr, source_file: s.file, source_sha256: ref.sha, mapping: s.verify });
  report.push({ ...s, id: entry.id, out: `${info.width}x${info.height}`, kb: Math.round(info.size / 1024), status: 'integrated' });
}
for (const d of map.derived ?? []) {
  const out = path.join(ROOT, 'public/assets/mevra', d.target), bak = path.join(BAK, d.target);
  if (fs.existsSync(out) && !fs.existsSync(bak)) { fs.mkdirSync(path.dirname(bak), { recursive: true }); fs.copyFileSync(out, bak); } fs.mkdirSync(path.dirname(out), { recursive: true });
  const i = await sharp(path.join(KEEP, d.file)).toColourspace('srgb').resize(d.w, d.h, { fit: 'cover', position: d.pos, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(out);
  report.push({ n: d.n, id: d.target, out: `${i.width}x${i.height}`, kb: Math.round(i.size / 1024), status: 'derived page image' });
}
fs.writeFileSync(path.join(ROOT, 'docs/asset-manifest.json'), JSON.stringify(man, null, 1) + '\n');
console.table(report.map(r => ({ n: r.n, pr: r.pr || '', id: r.id || '', out: r.out || '', kb: r.kb || '', status: r.status })));
