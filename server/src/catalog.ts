import type { Episode, Title, TitleKind } from './types.js';

interface RawTitle {
  name: string;
  kind: TitleKind;
  year: number;
  genres: string[];
  overview: string;
  cast: string[];
  creator: string;
  maturity?: string;
  runtime?: number;
  seasons?: number;
}

const RAW: RawTitle[] = [
  {
    name: 'Nightfall Protocol',
    kind: 'movie',
    year: 2024,
    genres: ['Action', 'Thriller'],
    overview:
      'A burned-out intelligence courier discovers the encrypted package she is carrying will start a war by sunrise, and only she can stop the handoff.',
    cast: ['Amara Osei', 'Luca Bennett', 'Sofia Marchetti'],
    creator: 'Dario Vance',
    maturity: 'TV-MA',
    runtime: 128,
  },
  {
    name: 'The Glass Orchard',
    kind: 'series',
    year: 2023,
    genres: ['Drama', 'Mystery'],
    overview:
      'When a family of orchardists inherits a greenhouse that never stops blooming, the town begins remembering a summer that never happened.',
    cast: ['Ingrid Salo', 'Peter Wren', 'Naomi Frost'],
    creator: 'Elena Kaur',
    maturity: 'TV-14',
    seasons: 2,
  },
  {
    name: 'Static Kingdom',
    kind: 'series',
    year: 2025,
    genres: ['Sci-Fi', 'Thriller'],
    overview:
      'Two rival radio engineers pick up a broadcast from a city that does not exist, and the signal starts rewriting the one they live in.',
    cast: ['Theo Nakamura', 'Rhea Castellan', 'Marcus Idowu'],
    creator: 'Jun Park',
    maturity: 'TV-MA',
    seasons: 3,
  },
  {
    name: 'Paper Lions',
    kind: 'movie',
    year: 2022,
    genres: ['Drama'],
    overview:
      'A retired boxer takes a job tutoring the son of the promoter who ended his career, and finds the fight he actually needed.',
    cast: ['Denzel Aduba', 'Clara Mendes', 'Ivo Petrov'],
    creator: 'Marianne Poole',
    maturity: 'R',
    runtime: 114,
  },
  {
    name: 'Cold Harbour',
    kind: 'series',
    year: 2021,
    genres: ['Crime', 'Drama'],
    overview:
      'A detective returns to the fishing town that raised her to investigate a disappearance everyone there has already agreed to forget.',
    cast: ['Fiona Doyle', 'Erik Lindqvist', 'Samir Haddad'],
    creator: 'Rowan Blake',
    maturity: 'TV-MA',
    seasons: 2,
  },
  {
    name: 'Ninety Second Rule',
    kind: 'movie',
    year: 2025,
    genres: ['Comedy', 'Romance'],
    overview:
      'A speed-dating host who can predict any breakup to the second meets the one person whose timer refuses to start.',
    cast: ['Priya Raman', 'Owen Kelly', 'Beatrice Lam'],
    creator: 'Nadia Cruz',
    maturity: 'PG-13',
    runtime: 99,
  },
  {
    name: 'Ash Cartography',
    kind: 'movie',
    year: 2023,
    genres: ['Sci-Fi', 'Drama'],
    overview:
      'After the ash fall, a mapmaker walks the ruined coast redrawing a country from memory, one survivor interview at a time.',
    cast: ['Yara Bishop', 'Tomas Reiner', 'Hana Oyelaran'],
    creator: 'Sebastian Ilori',
    maturity: 'TV-14',
    runtime: 141,
  },
  {
    name: 'Bureau of Small Miracles',
    kind: 'series',
    year: 2024,
    genres: ['Comedy', 'Fantasy'],
    overview:
      'A civil servant is transferred to the department that approves coincidences, where the paperwork is eternal and the stakes are personal.',
    cast: ['Gus Aliyev', 'Mirembe Ntale', 'Jonah Feld'],
    creator: 'Talia Brandt',
    maturity: 'TV-PG',
    seasons: 3,
  },
  {
    name: 'Iron Monsoon',
    kind: 'movie',
    year: 2021,
    genres: ['Action', 'Adventure'],
    overview:
      'A salvage crew races a category five storm to reach a freighter carrying the only cure their island will ever be offered.',
    cast: ['Kiri Tane', 'Andre Sousa', 'Lena Vogt'],
    creator: 'Hector Ruiz',
    maturity: 'PG-13',
    runtime: 122,
  },
  {
    name: 'The Quiet Tenant',
    kind: 'movie',
    year: 2024,
    genres: ['Horror', 'Thriller'],
    overview:
      'A landlord installs cameras to catch a rent skipper and records eleven nights of something that has been living in the walls far longer.',
    cast: ['Bea Kowalski', 'Nathan Cole', 'Ruth Ekwueme'],
    creator: 'Silas Moreau',
    maturity: 'R',
    runtime: 104,
  },
  {
    name: 'Saltwater Diplomacy',
    kind: 'series',
    year: 2022,
    genres: ['Drama', 'Political'],
    overview:
      'A junior translator becomes the only person both sides of a maritime standoff will speak to, and the only one who knows they are all lying.',
    cast: ['Mei-Ling Chow', 'Victor Abadi', 'Sarah Kestrel'],
    creator: 'Diane Achebe',
    maturity: 'TV-MA',
    seasons: 4,
  },
  {
    name: 'Grandma Runs the Heist',
    kind: 'movie',
    year: 2025,
    genres: ['Comedy', 'Crime'],
    overview:
      'Four retirees discover their care home is a laundering front and decide the pension they were promised is going to be collected in cash.',
    cast: ['Ivy Marsden', 'Bert Nowak', 'Gloria Sunday'],
    creator: 'Peter Ilkay',
    maturity: 'TV-14',
    runtime: 96,
  },
  {
    name: 'Vantablack Season',
    kind: 'series',
    year: 2025,
    genres: ['Sci-Fi', 'Horror'],
    overview:
      'A research station on the night side of a tidally locked world starts losing hours, then people, then the concept of morning.',
    cast: ['Nour Haddad', 'Jasper Quinn', 'Adaeze Obi'],
    creator: 'Kaya Lindström',
    maturity: 'TV-MA',
    seasons: 1,
  },
  {
    name: 'Bread and Circuits',
    kind: 'series',
    year: 2023,
    genres: ['Documentary'],
    overview:
      'Bakers in six cities rebuild their trade around machines that learned to knead, and argue about what is left of the craft.',
    cast: ['Various'],
    creator: 'Aurelie Diop',
    maturity: 'TV-G',
    seasons: 2,
  },
  {
    name: 'Last Train to Kalmar',
    kind: 'movie',
    year: 2020,
    genres: ['Drama', 'Romance'],
    overview:
      'Two strangers share a sleeper cabin and agree to tell each other only true things until the border, where both plan to disappear.',
    cast: ['Stellan Bjork', 'Miriam Vos', 'Odile Ferrand'],
    creator: 'Greta Halvorsen',
    maturity: 'PG-13',
    runtime: 108,
  },
  {
    name: 'Hollow Point Symphony',
    kind: 'movie',
    year: 2022,
    genres: ['Action', 'Crime'],
    overview:
      'A concert hall becomes a chessboard when a conductor realises the orchestra has been infiltrated and the finale is a signal to kill.',
    cast: ['Rafael Duarte', 'Ines Barros', 'Wen Zhou'],
    creator: 'Nikolai Sorin',
    maturity: 'R',
    runtime: 117,
  },
  {
    name: 'Homework for Monsters',
    kind: 'series',
    year: 2024,
    genres: ['Animation', 'Family'],
    overview:
      'At a boarding school for creatures who scare for a living, the least frightening student turns out to be the best at homework.',
    cast: ['Pip Ashford', 'Nell Okafor', 'Gordo Rivas'],
    creator: 'Mina Toledano',
    maturity: 'TV-Y7',
    seasons: 3,
  },
  {
    name: 'The Sommelier Job',
    kind: 'movie',
    year: 2023,
    genres: ['Crime', 'Comedy'],
    overview:
      'A disgraced wine expert is blackmailed into authenticating a cellar of forgeries for the family that ruined her palate.',
    cast: ['Camille Auger', 'Bruno Setti', 'Harriet Vance'],
    creator: 'Louis Perrin',
    maturity: 'TV-14',
    runtime: 111,
  },
  {
    name: 'Signal Fires',
    kind: 'series',
    year: 2021,
    genres: ['Drama', 'Adventure'],
    overview:
      'Five strangers stranded across a mountain range keep each other alive using a chain of bonfires and a shared, impossible deadline.',
    cast: ['Alma Reyes', 'Kwame Boateng', 'Silje Rasmussen'],
    creator: 'Tomas Herrera',
    maturity: 'TV-14',
    seasons: 2,
  },
  {
    name: 'Deep Field',
    kind: 'movie',
    year: 2025,
    genres: ['Sci-Fi', 'Adventure'],
    overview:
      'An observatory intern finds a star that is one second ahead of everything else in the sky and follows the discrepancy to its source.',
    cast: ['Iris Tanaka', 'Cal Whitfield', 'Deniz Aydin'],
    creator: 'Ravi Menon',
    maturity: 'PG-13',
    runtime: 134,
  },
  {
    name: 'Concrete Garden',
    kind: 'series',
    year: 2022,
    genres: ['Drama'],
    overview:
      'Residents of a condemned tower block turn the stairwells into a farm and the eviction notice into a founding document.',
    cast: ['Junior Mbeki', 'Sasha Petrenko', 'Lorna Pike'],
    creator: 'Femi Ajayi',
    maturity: 'TV-MA',
    seasons: 3,
  },
  {
    name: 'The Understudy',
    kind: 'movie',
    year: 2021,
    genres: ['Thriller', 'Drama'],
    overview:
      'A second-choice actor gets the role of a lifetime when the lead vanishes, then realises the part was written to be survived, not performed.',
    cast: ['Delphine Roux', 'Arthur Kade', 'Nina Bergstrom'],
    creator: 'Corinne Blake',
    maturity: 'R',
    runtime: 106,
  },
  {
    name: 'Wildwater',
    kind: 'series',
    year: 2020,
    genres: ['Documentary', 'Adventure'],
    overview:
      'Free divers, river guides and rescue swimmers explain what the water takes from them and why they keep going back.',
    cast: ['Various'],
    creator: 'Anders Wolfe',
    maturity: 'TV-PG',
    seasons: 1,
  },
  {
    name: 'Fireflies in Winter',
    kind: 'movie',
    year: 2024,
    genres: ['Romance', 'Drama'],
    overview:
      'Two hospice volunteers fall in love over the night shift and try to build a life out of borrowed hours.',
    cast: ['Hana Sato', 'Gabriel Onate', 'Ruth Ellery'],
    creator: 'Lucia Ferrante',
    maturity: 'PG-13',
    runtime: 118,
  },
  {
    name: 'Zero Trust',
    kind: 'series',
    year: 2025,
    genres: ['Thriller', 'Crime'],
    overview:
      'A security researcher who broke a bank for fun is drafted to defend it, and discovers her own exploit is already inside the vault.',
    cast: ['Dana Villalobos', 'Ori Shalev', 'Bram de Vries'],
    creator: 'Ken Adeyemi',
    maturity: 'TV-MA',
    seasons: 2,
  },
  {
    name: 'Kingdom of Rust',
    kind: 'movie',
    year: 2022,
    genres: ['Adventure', 'Fantasy'],
    overview:
      'In a world where metal remembers who forged it, a scavenger girl wakes a sword that would rather talk than fight.',
    cast: ['Tilda Marsh', 'Emeka Nwosu', 'Rune Halvard'],
    creator: 'Vera Solano',
    maturity: 'PG',
    runtime: 125,
  },
  {
    name: 'Table for Nine',
    kind: 'series',
    year: 2023,
    genres: ['Comedy', 'Drama'],
    overview:
      'A family restaurant survives one impossible dinner service per episode, and one impossible conversation after closing.',
    cast: ['Rosa Calderon', 'Mateo Calderon', 'Suki Tran'],
    creator: 'Paloma Vidal',
    maturity: 'TV-14',
    seasons: 4,
  },
  {
    name: 'Sleeper Wave',
    kind: 'movie',
    year: 2020,
    genres: ['Thriller'],
    overview:
      'A lifeguard with a photographic memory recognises a drowned man from a case that was officially closed a decade ago.',
    cast: ['Nadine Faber', 'Elias Mwangi', 'Grant Holloway'],
    creator: 'Simone Barre',
    maturity: 'R',
    runtime: 101,
  },
  {
    name: 'Nomad Frequency',
    kind: 'series',
    year: 2024,
    genres: ['Adventure', 'Documentary'],
    overview:
      'A musician drives an old van across three continents recording one collaboration in every town that will have her.',
    cast: ['Ayla Demir'],
    creator: 'Ayla Demir',
    maturity: 'TV-PG',
    seasons: 2,
  },
  {
    name: 'The Lighthouse Equation',
    kind: 'movie',
    year: 2023,
    genres: ['Mystery', 'Drama'],
    overview:
      'A mathematician inherits a lighthouse and the unfinished proof its previous keeper carved into every surface inside.',
    cast: ['Orla Finn', 'Yusuf Kaya', 'Margot Sinclair'],
    creator: 'Alec Ravensworth',
    maturity: 'TV-14',
    runtime: 119,
  },
  {
    name: 'Neon Provincial',
    kind: 'series',
    year: 2021,
    genres: ['Crime', 'Thriller'],
    overview:
      'A small-city vice unit works cases that keep leading back to the one nightclub nobody in the department is allowed to enter.',
    cast: ['Trini Ocampo', 'Boris Lang', 'Aiko Mori'],
    creator: 'Dmitri Sava',
    maturity: 'TV-MA',
    seasons: 3,
  },
  {
    name: 'Every Second Tuesday',
    kind: 'movie',
    year: 2025,
    genres: ['Comedy', 'Drama'],
    overview:
      'Divorced parents share custody of a dog, a bakery and a grudge, and negotiate all three every second Tuesday.',
    cast: ['Marta Ilves', 'Colin Hardy', 'Pearl Ntim'],
    creator: 'Josie Faraday',
    maturity: 'PG-13',
    runtime: 94,
  },
  {
    name: 'The Cartographer of Bones',
    kind: 'series',
    year: 2022,
    genres: ['Mystery', 'Horror'],
    overview:
      'A forensic anthropologist maps a mass grave and finds the layout matches a children s rhyme still sung in the nearest village.',
    cast: ['Vesna Kral', 'Idris Bello', 'Anneke Stam'],
    creator: 'Marek Dubois',
    maturity: 'TV-MA',
    seasons: 2,
  },
  {
    name: 'Hard Landing',
    kind: 'movie',
    year: 2021,
    genres: ['Action', 'Drama'],
    overview:
      'A bush pilot with one working engine and eight passengers has forty minutes of fuel and a valley she has never flown sober.',
    cast: ['Joan Verity', 'Sam Okonkwo', 'Pietro Lanza'],
    creator: 'Carl Renner',
    maturity: 'PG-13',
    runtime: 97,
  },
  {
    name: 'Cinnamon and Gunpowder',
    kind: 'series',
    year: 2024,
    genres: ['Adventure', 'Comedy'],
    overview:
      'A ship s cook is kidnapped by a pirate captain who demands one extraordinary meal a week in exchange for his life.',
    cast: ['Bess Whitlock', 'Amir Farouk', 'Greta Skarsgard'],
    creator: 'Noel Dunmore',
    maturity: 'TV-14',
    seasons: 2,
  },
  {
    name: 'Half Life of a Promise',
    kind: 'movie',
    year: 2022,
    genres: ['Drama', 'Sci-Fi'],
    overview:
      'A physicist tests a memory drug on herself to keep a promise she can no longer remember making.',
    cast: ['Rina Oduya', 'Felix Brandt', 'Chloe Marchand'],
    creator: 'Ariel Kaminski',
    maturity: 'TV-MA',
    runtime: 112,
  },
  {
    name: 'Court of Small Claims',
    kind: 'series',
    year: 2023,
    genres: ['Comedy'],
    overview:
      'A retired judge holds court in a laundromat and somehow settles the disputes the real system keeps losing.',
    cast: ['Hattie Boone', 'Ravi Shastri', 'Dot McElroy'],
    creator: 'Bernie Kwan',
    maturity: 'TV-PG',
    seasons: 5,
  },
  {
    name: 'Blackout Coast',
    kind: 'movie',
    year: 2025,
    genres: ['Thriller', 'Sci-Fi'],
    overview:
      'When the grid dies for nine hundred miles, a lineman walks the transmission corridor and finds every tower has been cut from the inside.',
    cast: ['Otis Grange', 'Nadia Belkacem', 'Wren Kohl'],
    creator: 'Iris Bellweather',
    maturity: 'TV-MA',
    runtime: 123,
  },
  {
    name: 'Peak Season',
    kind: 'series',
    year: 2020,
    genres: ['Drama', 'Romance'],
    overview:
      'Staff at a ski resort live nine lifetimes between December and April, and pretend none of it counts once the snow goes.',
    cast: ['Lily Ashcombe', 'Nils Berger', 'Tavi Roman'],
    creator: 'Sandrine Colbert',
    maturity: 'TV-MA',
    seasons: 3,
  },
  {
    name: 'The Long Con of Marla Vane',
    kind: 'movie',
    year: 2024,
    genres: ['Crime', 'Drama'],
    overview:
      'A grifter spends eleven years building a fake charity in order to steal one very specific painting back.',
    cast: ['Marla Vane', 'Hugh Ambrose', 'Kiona Redfeather'],
    creator: 'Emmanuel Osei',
    maturity: 'R',
    runtime: 129,
  },
  {
    name: 'Rocket Garden',
    kind: 'series',
    year: 2025,
    genres: ['Family', 'Sci-Fi'],
    overview:
      'Three kids restore a decommissioned launch pad in their grandfather s field and accidentally get an agency s attention.',
    cast: ['Sunny Adeyinka', 'Bo Fletcher', 'Maya Ilyich'],
    creator: 'Grace Toomey',
    maturity: 'TV-Y7',
    seasons: 2,
  },
  {
    name: 'Winter Count',
    kind: 'movie',
    year: 2023,
    genres: ['Drama', 'Western'],
    overview:
      'A rancher and the surveyor sent to take her land spend a blizzard in the same cabin arguing about what a border means.',
    cast: ['Etta Coyne', 'Ward Delgado', 'June Featherstone'],
    creator: 'Hollis Marr',
    maturity: 'TV-14',
    runtime: 116,
  },
];

const EPISODE_TITLES = [
  'First Light',
  'The Long Way Down',
  'Everything We Buried',
  'Static',
  'Small Mercies',
  'The Second Door',
  'Ledger',
  'Nobody Sleeps Tonight',
  'Homecoming',
  'The Last Good Hour',
];

function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function buildEpisodes(raw: RawTitle, id: string): Episode[] {
  const episodes: Episode[] = [];
  const seasons = raw.seasons ?? 1;
  for (let season = 1; season <= seasons; season += 1) {
    const count = 6 + (hash(`${id}-${season}`) % 3);
    for (let number = 1; number <= count; number += 1) {
      const seed = hash(`${id}-${season}-${number}`);
      episodes.push({
        id: `${id}-s${season}e${number}`,
        season,
        number,
        name: EPISODE_TITLES[seed % EPISODE_TITLES.length],
        overview: `Season ${season}, episode ${number}. ${raw.overview.split('. ')[0]}.`,
        runtime: 38 + (seed % 22),
      });
    }
  }
  return episodes;
}

const CURRENT_YEAR = 2025;

export const TITLES: Title[] = RAW.map((raw, index) => {
  const id = slugify(raw.name);
  const seed = hash(id);
  const title: Title = {
    id,
    name: raw.name,
    kind: raw.kind,
    year: raw.year,
    maturity: raw.maturity ?? 'TV-14',
    genres: raw.genres,
    tags: [raw.genres[0], raw.kind === 'series' ? 'Bingeworthy' : 'Cinematic', seed % 2 ? 'Suspenseful' : 'Emotional'],
    overview: raw.overview,
    cast: raw.cast,
    creator: raw.creator,
    matchScore: 70 + (seed % 30),
    runtime: raw.runtime,
    seasons: raw.seasons,
    episodes: raw.kind === 'series' ? buildEpisodes(raw, id) : undefined,
    trending: index % 3 === 0,
    topTen: index % 7 === 1,
    newRelease: raw.year >= CURRENT_YEAR,
    clip: seed % 3,
  };
  return title;
});

export const TITLES_BY_ID = new Map(TITLES.map((title) => [title.id, title]));

export const GENRES = Array.from(new Set(TITLES.flatMap((title) => title.genres))).sort();
