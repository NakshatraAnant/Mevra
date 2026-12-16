import { NextResponse } from 'next/server'; import fs from 'node:fs/promises'; import path from 'node:path'; import { live } from '@/lib/db'; import { can, currentAdmin } from '@/lib/auth';
const T: Record<string, string> = { webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', glb: 'model/gltf-binary' };
const NF = () => new NextResponse('Not found', { status: 404 });
/** Uploaded media. Laboratory certificates are served only by /api/certificates, and community photos only once approved (staff can preview). */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params; const m = file.match(/^[0-9a-f-]{36}\.(webp|jpg|png|glb)$/); if (!m) return NF();
  const sql = live(); if ((await sql`SELECT 1 FROM lot_certificates WHERE file_path = ${file}`).length) return NF();
  const [s] = await sql`SELECT status FROM submissions WHERE file = ${file}`; const priv = !!s && s.status !== 'approved';
  if (priv && !can(await currentAdmin(), 'content')) return NF();
  try { const b = await fs.readFile(path.join(process.cwd(), 'uploads', file)); return new NextResponse(new Uint8Array(b), { headers: { 'content-type': T[m[1]], 'x-content-type-options': 'nosniff', 'cache-control': priv ? 'private, no-store' : 'public, max-age=31536000, immutable' } }); } catch { return NF(); }
}
