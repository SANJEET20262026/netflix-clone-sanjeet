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
  kind: 'movie' | 'series';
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
  posterUrl: string;
  backdropUrl: string;
  stillUrl: string;
  videoUrl: string;
  durationLabel: string;
}

export interface Row {
  id: string;
  name: string;
  numbered?: boolean;
  titles: Title[];
}

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  isKids: number;
}

export interface User {
  id: string;
  email: string;
  plan: string;
}

export interface ProgressEntry {
  titleId: string;
  seconds: number;
  duration: number;
}

export interface HomeResponse {
  hero: Title;
  rows: Row[];
  progress: ProgressEntry[];
  myList: string[];
}
