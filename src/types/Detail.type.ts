export interface DetailResponse {
  id: number;
  tmdbId: number;
  slug: string;
  title: string;
  adult: boolean;
  type: string;
  poster: string;
  cover: string;
  rating: number;
  status: string;
  duration: string;
  release_date: string;
  certification: string;
  content_rating: string;
  tagline: string;
  original_language: string;
  origin_country: string[];
  budget: number;
  budget_formatted: string;
  revenue: number;
  revenue_formatted: string;
  imdb_id: string;
  imdb_url: string;
  genres: Genre[];
  director: string;
  directorId: number;
  writers: Writer[];
  synopsis: string;
  casts: Cast[];
  trailers: Trailer[];
  recommendations: Recommendation[];
  seasons: any[];
  number_of_seasons: number;
  number_of_episodes: number;
  collection: Collection;
  networks: any[];
  production_companies: Productioncompany[];
}

interface Productioncompany {
  id: number;
  name: string;
  logo: string;
}

interface Collection {
  id: number;
  name: string;
  poster_path: string;
  backdrop_path: string;
}

interface Recommendation {
  id: number;
  tmdbId: number;
  slug: string;
  title: string;
  adult: boolean;
  type: string;
  poster: string;
  cover: string;
  rating: number;
  release_date: string;
  synopsis: string;
  original_language: string;
  genre_ids: number[];
}

interface Trailer {
  name: string;
  site: string;
  type: string;
  official: boolean;
  url: string;
}

interface Cast {
  id: number;
  name: string;
  character: string;
  image: string;
}

interface Writer {
  id: number;
  name: string;
}

interface Genre {
  slug: string;
  id: number;
  name: string;
}
