import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { db } from './db.js';

const SECRET = process.env.JWT_SECRET ?? 'dev-secret-change-me';
const TOKEN_TTL = '7d';

export interface AuthUser {
  id: string;
  email: string;
  plan: string;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export function signToken(userId: string): string {
  return jwt.sign({ sub: userId }, SECRET, { expiresIn: TOKEN_TTL });
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Not authenticated' });
    return;
  }
  try {
    const payload = jwt.verify(header.slice(7), SECRET) as { sub: string };
    const user = db
      .prepare('SELECT id, email, plan FROM users WHERE id = ?')
      .get(payload.sub) as AuthUser | undefined;
    if (!user) {
      res.status(401).json({ error: 'Not authenticated' });
      return;
    }
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: 'Session expired' });
  }
}

export function requireProfile(req: Request, res: Response): string | null {
  const profileId = (req.query.profileId as string | undefined) ?? (req.body?.profileId as string | undefined);
  if (!profileId) {
    res.status(400).json({ error: 'profileId is required' });
    return null;
  }
  const owned = db
    .prepare('SELECT id FROM profiles WHERE id = ? AND user_id = ?')
    .get(profileId, req.user!.id) as { id: string } | undefined;
  if (!owned) {
    res.status(404).json({ error: 'Profile not found' });
    return null;
  }
  return owned.id;
}
