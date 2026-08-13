import { randomUUID } from 'node:crypto';
import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../auth.js';
import { db, now } from '../db.js';

export const profilesRouter = Router();

profilesRouter.use(requireAuth);

const profileInput = z.object({
  name: z.string().min(1).max(20),
  avatar: z.enum(['red', 'blue', 'yellow', 'green', 'purple']),
  isKids: z.boolean().optional(),
});

function listProfiles(userId: string) {
  return db
    .prepare('SELECT id, name, avatar, is_kids AS isKids FROM profiles WHERE user_id = ? ORDER BY created_at')
    .all(userId);
}

profilesRouter.get('/', (req, res) => {
  res.json({ profiles: listProfiles(req.user!.id) });
});

profilesRouter.post('/', (req, res) => {
  const parsed = profileInput.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0].message });
    return;
  }
  const count = db.prepare('SELECT COUNT(*) AS n FROM profiles WHERE user_id = ?').get(req.user!.id) as { n: number };
  if (count.n >= 5) {
    res.status(400).json({ error: 'You can create up to 5 profiles' });
    return;
  }
  const id = randomUUID();
  db.prepare('INSERT INTO profiles (id, user_id, name, avatar, is_kids, created_at) VALUES (?, ?, ?, ?, ?, ?)').run(
    id,
    req.user!.id,
    parsed.data.name,
    parsed.data.avatar,
    parsed.data.isKids ? 1 : 0,
    now(),
  );
  res.status(201).json({ profiles: listProfiles(req.user!.id) });
});

profilesRouter.patch('/:id', (req, res) => {
  const parsed = profileInput.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0].message });
    return;
  }
  const existing = db
    .prepare('SELECT id, name, avatar, is_kids AS isKids FROM profiles WHERE id = ? AND user_id = ?')
    .get(req.params.id, req.user!.id) as { id: string; name: string; avatar: string; isKids: number } | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Profile not found' });
    return;
  }
  db.prepare('UPDATE profiles SET name = ?, avatar = ?, is_kids = ? WHERE id = ?').run(
    parsed.data.name ?? existing.name,
    parsed.data.avatar ?? existing.avatar,
    parsed.data.isKids === undefined ? existing.isKids : Number(parsed.data.isKids),
    existing.id,
  );
  res.json({ profiles: listProfiles(req.user!.id) });
});

profilesRouter.delete('/:id', (req, res) => {
  const count = db.prepare('SELECT COUNT(*) AS n FROM profiles WHERE user_id = ?').get(req.user!.id) as { n: number };
  if (count.n <= 1) {
    res.status(400).json({ error: 'You need at least one profile' });
    return;
  }
  db.prepare('DELETE FROM profiles WHERE id = ? AND user_id = ?').run(req.params.id, req.user!.id);
  res.json({ profiles: listProfiles(req.user!.id) });
});
