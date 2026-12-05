export interface ServersResponse {
  tmdbId: string;
  title: string;
  type: string;
  seasonsList: any[];
  servers: Server[];
}

interface Server {
  id: string;
  name: string;
  server: string;
  url: string;
}
