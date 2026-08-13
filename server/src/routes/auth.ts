import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, signToken } from '../auth.js';
import { db, now } from '../db.js';

const credentials = z.object({
  email: z.string().email(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const DEFAULT_AVATARS = ['red', 'blue', 'yellow', 'green', 'purple'];

export const authRouter = Router();

function profilesOf(userId: string) {
  return db
    .prepare('SELECT id, name, avatar, is_kids AS isKids FROM profiles WHERE user_id = ? ORDER BY created_at')
    .all(userId);
}

authRouter.post('/signup', (req, res) => {
  const parsed = credentials.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0].message });
    return;
  }
  const { email, password } = parsed.data;
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase());
  if (existing) {
    res.status(409).json({ error: 'An account with that email already exists' });
    return;
  }
  const id = randomUUID();
  db.prepare('INSERT INTO users (id, email, password_hash, plan, created_at) VALUES (?, ?, ?, ?, ?)').run(
    id,
    email.toLowerCase(),
    bcrypt.hashSync(password, 10),
    'standard',
    now(),
  );
  const profileName = email.split('@')[0].slice(0, 12);
  db.prepare('INSERT INTO profiles (id, user_id, name, avatar, is_kids, created_at) VALUES (?, ?, ?, ?, 0, ?)').run(
    randomUUID(),
    id,
    profileName.charAt(0).toUpperCase() + profileName.slice(1),
    DEFAULT_AVATARS[0],
    now(),
  );
  res.status(201).json({
    token: signToken(id),
    user: { id, email: email.toLowerCase(), plan: 'standard' },
    profiles: profilesOf(id),
  });
});

authRouter.post('/login', (req, res) => {
  const parsed = credentials.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0].message });
    return;
  }
  const { email, password } = parsed.data;
  const user = db
    .prepare('SELECT id, email, plan, password_hash AS passwordHash FROM users WHERE email = ?')
    .get(email.toLowerCase()) as { id: string; email: string; plan: string; passwordHash: string } | undefined;
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    res.status(401).json({ error: 'Incorrect email or password' });
    return;
  }
  res.json({
    token: signToken(user.id),
    user: { id: user.id, email: user.email, plan: user.plan },
    profiles: profilesOf(user.id),
  });
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user, profiles: profilesOf(req.user!.id) });
});
