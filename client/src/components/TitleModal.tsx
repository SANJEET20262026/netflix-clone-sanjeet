import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useSession } from '../state/session';
import type { Title } from '../types';
import { TitleCard } from './TitleCard';

interface Props {
  titleId: string;
  onClose: () => void;
  onSelect: (title: Title) => void;
}

export function TitleModal({ titleId, onClose, onSelect }: Props) {
  const navigate = useNavigate();
  const { myList, toggleMyList } = useSession();
  const [title, setTitle] = useState<Title | null>(null);
  const [similar, setSimilar] = useState<Title[]>([]);
  const [season, setSeason] = useState(1);

  useEffect(() => {
    setTitle(null);
    api.title(titleId).then((data) => {
      setTitle(data.title);
      setSimilar(data.similar);
      setSeason(1);
    });
  }, [titleId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const inList = title ? myList.includes(title.id) : false;
  const episodes = title?.episodes?.filter((episode) => episode.season === season) ?? [];

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={title?.name}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        {title && (
          <>
            <div className="modal-hero">
              <img src={title.backdropUrl} alt={title.name} />
              <div className="modal-hero-content">
                <h2 style={{ fontSize: 34, margin: '0 0 16px' }}>{title.name}</h2>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <button type="button" className="btn-play" onClick={() => navigate(`/watch/${title.id}`)}>
                    ▶ Play
                  </button>
                  <button
                    type="button"
                    className={`icon-btn${inList ? ' active' : ''}`}
                    onClick={() => void toggleMyList(title.id)}
                    aria-label={inList ? 'Remove from My List' : 'Add to My List'}
                  >
                    {inList ? '✓' : '+'}
                  </button>
                </div>
              </div>
            </div>
            <div className="modal-body">
              <div>
                <div className="meta-line">
                  <span className="match">{title.matchScore}% Match</span>
                  <span>{title.year}</span>
                  <span className="maturity">{title.maturity}</span>
                  <span>{title.durationLabel}</span>
                  <span className="maturity">HD</span>
                </div>
                <p style={{ lineHeight: 1.5, margin: 0 }}>{title.overview}</p>
                <div className="pill-row">
                  {title.tags.map((tag) => (
                    <span className="pill" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="modal-facts">
                Cast: <span>{title.cast.join(', ')}</span>
                <br />
                Genres: <span>{title.genres.join(', ')}</span>
                <br />
                Created by: <span>{title.creator}</span>
              </div>
            </div>

            {title.kind === 'series' && (
              <div className="episodes">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h3>Episodes</h3>
                  <select className="select" value={season} onChange={(event) => setSeason(Number(event.target.value))}>
                    {Array.from({ length: title.seasons ?? 1 }, (_, index) => index + 1).map((value) => (
                      <option key={value} value={value}>
                        Season {value}
                      </option>
                    ))}
                  </select>
                </div>
                {episodes.map((episode) => (
                  <button type="button" className="episode" key={episode.id} onClick={() => navigate(`/watch/${title.id}`)}>
                    <span style={{ fontSize: 20, color: '#d2d2d2' }}>{episode.number}</span>
                    <img src={title.stillUrl} alt="" />
                    <span>
                      <h4>{episode.name}</h4>
                      <p>{episode.overview}</p>
                    </span>
                    <span style={{ color: '#999', fontSize: 13 }}>{episode.runtime}m</span>
                  </button>
                ))}
              </div>
            )}

            {similar.length > 0 && (
              <div className="episodes">
                <h3>More Like This</h3>
                <div className="grid" style={{ padding: 0 }}>
                  {similar.slice(0, 6).map((item) => (
                    <TitleCard key={item.id} title={item} onSelect={onSelect} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
