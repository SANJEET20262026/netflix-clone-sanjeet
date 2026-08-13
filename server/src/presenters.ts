import type { Title } from './types.js';

export interface PublicTitle extends Title {
  posterUrl: string;
  backdropUrl: string;
  stillUrl: string;
  videoUrl: string;
  durationLabel: string;
}

export function toPublicTitle(title: Title): PublicTitle {
  const durationLabel =
    title.kind === 'movie'
      ? `${Math.floor((title.runtime ?? 0) / 60)}h ${(title.runtime ?? 0) % 60}m`
      : `${title.seasons} Season${(title.seasons ?? 1) > 1 ? 's' : ''}`;
  return {
    ...title,
    posterUrl: `/api/art/poster/${title.id}.svg`,
    backdropUrl: `/api/art/backdrop/${title.id}.svg`,
    stillUrl: `/api/art/still/${title.id}.svg`,
    videoUrl: `/media/clip-${title.clip}.mp4`,
    durationLabel,
  };
}
