export type TitleKind = 'movie' | 'series';

export interface Episode {
  id: string;
  season: number;
  number: number;
  name: string;
  overview: string;
  runtime: number;
}

export interface Title {
  id: string;
  name: string;
  kind: TitleKind;
  year: number;
  maturity: string;
  genres: string[];
  tags: string[];
  overview: string;
  cast: string[];
  creator: string;
  matchScore: number;
  runtime?: number;
  seasons?: number;
  episodes?: Episode[];
  trending: boolean;
  topTen: boolean;
  newRelease: boolean;
  clip: number;
}
