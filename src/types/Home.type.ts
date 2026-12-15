export interface HomeResponse {
  movies: HomeMovies;
  tv: HomeTv;
}

export interface HomeTv {
  latest: DataHome[];
  popular: DataHome[];
  topRated: DataHome[];
}

export interface HomeMovies {
  nowPlaying: DataHome[];
  popular: DataHome[];
  topRated: DataHome[];
  upcoming: DataHome[];
}

export interface DataHome {
  id: number;
  tmdbId: number;
  title: string;
  type: string;
  poster: string;
  backdrop: string;
  release_date: string;
  vote_average: number;
}

export interface DiscoverResponse {
  results: {
    id: number;
    title: string;
    poster_path: string | null;
    release_date: string;
    vote_average: number;
  }[];
}
