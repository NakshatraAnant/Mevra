// Writes docs/asset-registry.csv: every canonical prompt (PR-001..PR-196) with its integration status.
// Usage: node tools/assets/report.mjs   (prints the reconciliation counts)
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
const ROOT = path.resolve(import.meta.dirname, '../..');
const prompts = JSON.parse(fs.readFileSync(path.join(ROOT, 'source-assets/extracted-2/DRY_FRUITS_WEBSITE_VISUAL_ASSET_LIBRARY/13_IMAGE_GENERATION_PROMPTS/image_generation_prompts.json'), 'utf8'));
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/generated-photo-mapping.json'), 'utf8'));
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/asset-manifest.json'), 'utf8'));
const bySlot = Object.fromEntries(map.slots.map(s => [s.pr, s]));
// PR-001 (desktop hero) was supplied by the first library ZIP and is HOM-001 on the site.
const EARLIER = { 'PR-001': { file: 'homepage-hero-desktop.webp (first library ZIP)', target: 'homepage/homepage-hero-desktop.webp', id: 'HOM-001' } };
const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
const rows = [['pr_id', 'asset_id', 'priority', 'planned_path', 'planned_px', 'status', 'source_file', 'site_path', 'site_manifest_id', 'site_px', 'site_kb', 'format', 'mapping_note']];
const n = { planned: prompts.length, integrated: 0, provisional: 0, earlier: 0, missing: { P0: 0, P1: 0, P2: 0, P3: 0 } };
for (const p of prompts) {
  const s = bySlot[p.prompt_id], e = EARLIER[p.prompt_id];
  let status = 'missing', src = '', site = '', id = '', px = '', kb = '', note = '';
  if (s || e) {
    const t = (s || e).target; site = `/assets/mevra/${t}`; const f = path.join(ROOT, 'public', site);
    const m = await sharp(f).metadata(); px = `${m.width}x${m.height}`; kb = Math.round(fs.statSync(f).size / 1024);
    src = (s || e).file; id = e ? e.id : man.find(x => x.filename === path.basename(t))?.id;
    if (e) { status = 'integrated (earlier batch)'; n.earlier++; } else if (s.verify.startsWith('provisional')) { status = 'integrated, provisional'; n.provisional++; note = s.verify; } else { status = 'integrated'; n.integrated++; note = s.verify; }
  } else n.missing[p.priority]++;
  rows.push([p.prompt_id, p.asset_id, p.priority, p.output_path, `${p.width}x${p.height}`, status, src, site, id, px, kb, site ? 'WebP' : '', note]);
}
fs.writeFileSync(path.join(ROOT, 'docs/asset-registry.csv'), rows.map(r => r.map(q).join(',')).join('\n') + '\n');
console.log(JSON.stringify({ ...n, missingTotal: Object.values(n.missing).reduce((a, b) => a + b, 0), unplaced: map.unplaced.length }, null, 1));
