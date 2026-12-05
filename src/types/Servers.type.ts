export interface ServersResponse {
  tmdbId: string;
  title: string;
  type: string;
  seasonsList: Season[];
  servers: Server[];
}

interface Server {
  id: string;
  name: string;
  server: string;
  url: string;
}

interface Season {
  air_date: string;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  season_number: number;
  vote_average: number;
}
