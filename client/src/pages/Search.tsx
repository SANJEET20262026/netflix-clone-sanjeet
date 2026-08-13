import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import { TitleCard } from '../components/TitleCard';
import { TitleModal } from '../components/TitleModal';
import type { Title } from '../types';

export function Search() {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const [titles, setTitles] = useState<Title[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setTitles([]);
      return;
    }
    const timer = setTimeout(() => {
      api.search(query).then((data) => setTitles(data.titles));
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="page">
      <div className="page-head">
        <h1>{titles.length ? `Results for “${query}”` : `No results for “${query}”`}</h1>
      </div>
      {titles.length === 0 ? (
        <div className="empty">Try a different title, genre, cast member or creator.</div>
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
