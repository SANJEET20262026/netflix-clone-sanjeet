import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { TitleModal } from '../components/TitleModal';
import { TitleRow } from '../components/TitleRow';
import { useSession } from '../state/session';
import type { HomeResponse, Title } from '../types';

export function Browse() {
  const { profile, myList, toggleMyList } = useSession();
  const navigate = useNavigate();
  const [home, setHome] = useState<HomeResponse | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const load = useCallback(() => {
    if (!profile) return;
    api.home(profile.id).then(setHome);
  }, [profile]);

  useEffect(load, [load]);
  useEffect(() => {
    if (home) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myList.length]);

  const progress = useMemo(() => {
    const map: Record<string, number> = {};
    for (const entry of home?.progress ?? []) {
      if (entry.duration > 0) map[entry.titleId] = entry.seconds / entry.duration;
    }
    return map;
  }, [home]);

  if (!home) return <div className="loading">Loading…</div>;

  const hero = home.hero;
  const heroInList = myList.includes(hero.id);

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-media">
          <img src={hero.backdropUrl} alt="" />
        </div>
        <div className="hero-content">
          <h1 className="hero-title">{hero.name}</h1>
          <div className="hero-meta">
            <span className="match">{hero.matchScore}% Match</span>
            <span>{hero.year}</span>
            <span className="maturity">{hero.maturity}</span>
            <span>{hero.durationLabel}</span>
          </div>
          <p className="hero-overview">{hero.overview}</p>
          <div className="hero-actions">
            <button type="button" className="btn-play" onClick={() => navigate(`/watch/${hero.id}`)}>
              ▶ Play
            </button>
            <button type="button" className="btn-info" onClick={() => setSelected(hero.id)}>
              ⓘ More Info
            </button>
            <button
              type="button"
              className={`icon-btn${heroInList ? ' active' : ''}`}
              onClick={() => void toggleMyList(hero.id)}
              aria-label={heroInList ? 'Remove from My List' : 'Add to My List'}
            >
              {heroInList ? '✓' : '+'}
            </button>
          </div>
        </div>
      </header>

      <div className="rows">
        {home.rows.map((row) => (
          <TitleRow key={row.id} row={row} progress={progress} onSelect={(title: Title) => setSelected(title.id)} />
        ))}
      </div>

      {selected && (
        <TitleModal titleId={selected} onClose={() => setSelected(null)} onSelect={(title) => setSelected(title.id)} />
      )}
    </div>
  );
}
