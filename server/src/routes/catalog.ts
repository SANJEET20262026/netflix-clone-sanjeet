import { Router } from 'express';
import { requireAuth, requireProfile } from '../auth.js';
import { GENRES, TITLES, TITLES_BY_ID } from '../catalog.js';
import { db } from '../db.js';
import { toPublicTitle, type PublicTitle } from '../presenters.js';
import type { Title } from '../types.js';

export const catalogRouter = Router();

catalogRouter.use(requireAuth);

interface Row {
  id: string;
  name: string;
  titles: PublicTitle[];
  numbered?: boolean;
}

function byGenre(genre: string): Title[] {
  return TITLES.filter((title) => title.genres.includes(genre));
}

function listTitleIds(profileId: string): string[] {
  return (
    db.prepare('SELECT title_id AS titleId FROM list_items WHERE profile_id = ? ORDER BY added_at DESC').all(profileId) as Array<{
      titleId: string;
    }>
  ).map((row) => row.titleId);
}

catalogRouter.get('/home', (req, res) => {
  const profileId = requireProfile(req, res);
  if (!profileId) return;

  const progressRows = db
    .prepare(
      'SELECT title_id AS titleId, seconds, duration FROM progress WHERE profile_id = ? AND seconds > 5 ORDER BY updated_at DESC LIMIT 12',
    )
    .all(profileId) as Array<{ titleId: string; seconds: number; duration: number }>;

  const myListIds = listTitleIds(profileId);

  const rows: Row[] = [];

  if (progressRows.length) {
    rows.push({
      id: 'continue',
      name: 'Continue Watching',
      titles: progressRows
        .map((row) => TITLES_BY_ID.get(row.titleId))
        .filter((title): title is Title => Boolean(title))
        .map(toPublicTitle),
    });
  }

  if (myListIds.length) {
    rows.push({
      id: 'my-list',
      name: 'My List',
      titles: myListIds
        .map((id) => TITLES_BY_ID.get(id))
        .filter((title): title is Title => Boolean(title))
        .map(toPublicTitle),
    });
  }

  rows.push({
    id: 'top-ten',
    name: 'Top 10 Today',
    numbered: true,
    titles: TITLES.slice()
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 10)
      .map(toPublicTitle),
  });

  rows.push({
    id: 'trending',
    name: 'Trending Now',
    titles: TITLES.filter((title) => title.trending).map(toPublicTitle),
  });

  rows.push({
    id: 'new',
    name: 'New Releases',
    titles: TITLES.filter((title) => title.newRelease).map(toPublicTitle),
  });

  rows.push({
    id: 'series',
    name: 'Binge-worthy Series',
    titles: TITLES.filter((title) => title.kind === 'series').map(toPublicTitle),
  });

  for (const genre of GENRES) {
    const titles = byGenre(genre);
    if (titles.length >= 3) {
      rows.push({ id: `genre-${genre.toLowerCase()}`, name: `${genre} Picks`, titles: titles.map(toPublicTitle) });
    }
  }

  const heroSeed = new Date().getUTCDate() % TITLES.length;
  res.json({
    hero: toPublicTitle(TITLES[heroSeed]),
    rows,
    progress: progressRows,
    myList: myListIds,
  });
});

catalogRouter.get('/genres', (_req, res) => {
  res.json({ genres: GENRES });
});

catalogRouter.get('/browse', (req, res) => {
  const kind = req.query.kind as string | undefined;
  const genre = req.query.genre as string | undefined;
  let titles = TITLES;
  if (kind === 'movie' || kind === 'series') titles = titles.filter((title) => title.kind === kind);
  if (genre) titles = titles.filter((title) => title.genres.includes(genre));
  res.json({ titles: titles.map(toPublicTitle) });
});

catalogRouter.get('/search', (req, res) => {
  const query = ((req.query.q as string | undefined) ?? '').trim().toLowerCase();
  if (!query) {
    res.json({ titles: [] });
    return;
  }
  const titles = TITLES.filter((title) => {
    const haystack = [title.name, title.overview, title.creator, ...title.genres, ...title.cast]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
  res.json({ titles: titles.map(toPublicTitle) });
});

catalogRouter.get('/titles/:id', (req, res) => {
  const title = TITLES_BY_ID.get(req.params.id);
  if (!title) {
    res.status(404).json({ error: 'Title not found' });
    return;
  }
  const similar = TITLES.filter(
    (other) => other.id !== title.id && other.genres.some((genre) => title.genres.includes(genre)),
  )
    .slice(0, 12)
    .map(toPublicTitle);
  res.json({ title: toPublicTitle(title), similar });
});
