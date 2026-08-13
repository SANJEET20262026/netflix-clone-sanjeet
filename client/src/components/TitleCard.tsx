import type { Title } from '../types';

interface Props {
  title: Title;
  rank?: number;
  progress?: number;
  onSelect: (title: Title) => void;
}

export function TitleCard({ title, rank, progress, onSelect }: Props) {
  const numbered = typeof rank === 'number';
  return (
    <button
      type="button"
      className={`card${numbered ? ' numbered' : ''}`}
      onClick={() => onSelect(title)}
      aria-label={title.name}
      data-testid={`card-${title.id}`}
    >
      {numbered && <span className="rank">{rank}</span>}
      <div style={{ flex: 1 }}>
        <img src={numbered ? title.posterUrl : title.stillUrl} alt={title.name} loading="lazy" />
        {progress !== undefined && progress > 0 && (
          <div className="card-progress">
            <span style={{ width: `${Math.min(100, progress * 100)}%` }} />
          </div>
        )}
        <div className="card-label">
          <span className="match">{title.matchScore}% Match</span>
          <span>{title.kind === 'series' ? `${title.seasons} Seasons` : title.durationLabel}</span>
        </div>
      </div>
    </button>
  );
}
