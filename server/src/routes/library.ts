import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireProfile } from '../auth.js';
import { TITLES_BY_ID } from '../catalog.js';
import { db, now } from '../db.js';
import { toPublicTitle } from '../presenters.js';
import type { Title } from '../types.js';

export const libraryRouter = Router();

libraryRouter.use(requireAuth);

function listIds(profileId: string): string[] {
  return (
    db.prepare('SELECT title_id AS titleId FROM list_items WHERE profile_id = ? ORDER BY added_at DESC').all(profileId) as Array<{
      titleId: string;
    }>
  ).map((row) => row.titleId);
}

libraryRouter.get('/list', (req, res) => {
  const profileId = requireProfile(req, res);
  if (!profileId) return;
  const ids = listIds(profileId);
  res.json({
    ids,
    titles: ids
      .map((id) => TITLES_BY_ID.get(id))
      .filter((title): title is Title => Boolean(title))
      .map(toPublicTitle),
  });
});

libraryRouter.post('/list', (req, res) => {
  const profileId = requireProfile(req, res);
  if (!profileId) return;
  const parsed = z.object({ titleId: z.string() }).safeParse(req.body);
  if (!parsed.success || !TITLES_BY_ID.has(parsed.data.titleId)) {
    res.status(400).json({ error: 'Unknown title' });
    return;
  }
  db.prepare('INSERT OR IGNORE INTO list_items (profile_id, title_id, added_at) VALUES (?, ?, ?)').run(
    profileId,
    parsed.data.titleId,
    now(),
  );
  res.status(201).json({ ids: listIds(profileId) });
});

libraryRouter.delete('/list/:titleId', (req, res) => {
  const profileId = requireProfile(req, res);
  if (!profileId) return;
  db.prepare('DELETE FROM list_items WHERE profile_id = ? AND title_id = ?').run(profileId, req.params.titleId);
  res.json({ ids: listIds(profileId) });
});

libraryRouter.get('/progress', (req, res) => {
  const profileId = requireProfile(req, res);
  if (!profileId) return;
  res.json({
    progress: db
      .prepare('SELECT title_id AS titleId, seconds, duration FROM progress WHERE profile_id = ?')
      .all(profileId),
  });
});

libraryRouter.post('/progress', (req, res) => {
  const profileId = requireProfile(req, res);
  if (!profileId) return;
  const parsed = z
    .object({ titleId: z.string(), seconds: z.number().min(0), duration: z.number().min(0) })
    .safeParse(req.body);
  if (!parsed.success || !TITLES_BY_ID.has(parsed.data.titleId)) {
    res.status(400).json({ error: 'Invalid progress payload' });
    return;
  }
  db.prepare(
    `INSERT INTO progress (profile_id, title_id, seconds, duration, updated_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(profile_id, title_id) DO UPDATE SET seconds = excluded.seconds, duration = excluded.duration, updated_at = excluded.updated_at`,
  ).run(profileId, parsed.data.titleId, parsed.data.seconds, parsed.data.duration, now());
  res.status(204).end();
});
