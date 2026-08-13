import { useEffect, useState } from 'react';
import { api } from '../api';
import { TitleCard } from '../components/TitleCard';
import { TitleModal } from '../components/TitleModal';
import { useSession } from '../state/session';
import type { Title } from '../types';

type Mode = 'series' | 'movies' | 'new' | 'my-list';

const HEADINGS: Record<Mode, string> = {
  series: 'TV Shows',
  movies: 'Movies',
  new: 'New & Popular',
  'my-list': 'My List',
};

export function Catalog({ mode }: { mode: Mode }) {
  const { profile, myList } = useSession();
  const [titles, setTitles] = useState<Title[] | null>(null);
  const [genres, setGenres] = useState<string[]>([]);
  const [genre, setGenre] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    api.genres().then((data) => setGenres(data.genres));
  }, []);

  useEffect(() => {
    setTitles(null);
    if (mode === 'my-list') {
      if (!profile) return;
      api.list(profile.id).then((data) => setTitles(data.titles));
      return;
    }
    const kind = mode === 'series' ? 'series' : mode === 'movies' ? 'movie' : undefined;
    api.browse({ kind, genre: genre || undefined }).then((data) => {
      const list = mode === 'new' ? data.titles.filter((title) => title.year >= 2024) : data.titles;
      setTitles(list);
    });
  }, [mode, genre, profile, myList.length]);

  return (
    <div className="page">
      <div className="page-head">
        <h1>{HEADINGS[mode]}</h1>
        {mode !== 'my-list' && (
          <select className="select" value={genre} onChange={(event) => setGenre(event.target.value)} aria-label="Filter by genre">
            <option value="">All Genres</option>
            {genres.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        )}
      </div>
      {!titles ? (
        <div className="empty">Loading…</div>
      ) : titles.length === 0 ? (
        <div className="empty">
          {mode === 'my-list' ? 'Your list is empty. Add titles with the + button.' : 'Nothing matches that filter.'}
        </div>
      ) : (
        <div className="grid">
          {titles.map((title) => (
            <TitleCard key={title.id} title={title} onSelect={(item) => setSelected(item.id)} />
          ))}
        </div>
      )}
      {selected && (
        <TitleModal titleId={selected} onClose={() => setSelected(null)} onSelect={(title) => setSelected(title.id)} />
      )}
    </div>
  );
}
