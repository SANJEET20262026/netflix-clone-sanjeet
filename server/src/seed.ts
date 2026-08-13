import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { TITLES } from './catalog.js';
import { db, now } from './db.js';

const EMAIL = 'demo@nextflix.test';
const PASSWORD = 'password123';

const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(EMAIL) as { id: string } | undefined;
if (existing) {
  console.log(`Demo user already exists: ${EMAIL} / ${PASSWORD}`);
  process.exit(0);
}

const userId = randomUUID();
db.prepare('INSERT INTO users (id, email, password_hash, plan, created_at) VALUES (?, ?, ?, ?, ?)').run(
  userId,
  EMAIL,
  bcrypt.hashSync(PASSWORD, 10),
  'premium',
  now(),
);

const profiles = [
  { name: 'Sanjeet', avatar: 'red', isKids: 0 },
  { name: 'Guest', avatar: 'blue', isKids: 0 },
  { name: 'Kids', avatar: 'yellow', isKids: 1 },
];

const profileIds = profiles.map((profile) => {
  const id = randomUUID();
  db.prepare('INSERT INTO profiles (id, user_id, name, avatar, is_kids, created_at) VALUES (?, ?, ?, ?, ?, ?)').run(
    id,
    userId,
    profile.name,
    profile.avatar,
    profile.isKids,
    now(),
  );
  return id;
});

for (const title of TITLES.slice(0, 4)) {
  db.prepare('INSERT OR IGNORE INTO list_items (profile_id, title_id, added_at) VALUES (?, ?, ?)').run(
    profileIds[0],
    title.id,
    now(),
  );
}

for (const title of TITLES.slice(6, 9)) {
  db.prepare('INSERT INTO progress (profile_id, title_id, seconds, duration, updated_at) VALUES (?, ?, ?, ?, ?)').run(
    profileIds[0],
    title.id,
    6 + Math.random() * 10,
    20,
    now(),
  );
}

console.log(`Seeded demo account: ${EMAIL} / ${PASSWORD}`);
