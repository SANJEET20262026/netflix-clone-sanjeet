import { useRef } from 'react';
import type { Row, Title } from '../types';
import { TitleCard } from './TitleCard';

interface Props {
  row: Row;
  progress?: Record<string, number>;
  onSelect: (title: Title) => void;
}

export function TitleRow({ row, progress, onSelect }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.85, behavior: 'smooth' });
  };

  if (!row.titles.length) return null;

  return (
    <section className="row" aria-label={row.name}>
      <h2>{row.name}</h2>
      <div className="row-viewport">
        <button type="button" className="row-arrow left" onClick={() => scrollBy(-1)} aria-label={`Scroll ${row.name} left`}>
          ‹
        </button>
        <div className="row-track" ref={trackRef}>
          {row.titles.map((title, index) => (
            <TitleCard
              key={title.id}
              title={title}
              rank={row.numbered ? index + 1 : undefined}
              progress={progress?.[title.id]}
              onSelect={onSelect}
            />
          ))}
        </div>
        <button type="button" className="row-arrow right" onClick={() => scrollBy(1)} aria-label={`Scroll ${row.name} right`}>
          ›
        </button>
      </div>
    </section>
  );
}
