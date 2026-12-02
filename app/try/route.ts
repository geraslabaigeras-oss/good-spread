import { NextResponse } from 'next/server';
import { randomBytes } from 'node:crypto';
import { makeSeed } from '@/data/seed';
import { ensureStore, logEvent, resetProduction } from '@/lib/server/db';

export const dynamic = 'force-dynamic';

/** "See a live board": every visitor gets their own fresh copy, dated a few days ahead so the forecast is real. */
export async function GET(req: Request) {
  await ensureStore();
  const p = makeSeed();
  const d = new Date(Date.now() + 5 * 86400000);
  p.dateISO = d.toLocaleDateString('en-CA', { timeZone: 'Europe/Vilnius' });
  const slug = `try-${randomBytes(3).toString('hex')}`;
  const id = await resetProduction(slug, false, p);
  await logEvent(id, 'created', { text: 'Sample shoot opened' });
  return NextResponse.redirect(new URL(`/board/${slug}`, req.url), 303);
}
