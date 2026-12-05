export interface SearchResponse {
  page: number;
  results: Result[];
  total_pages: number;
  total_results: number;
}

interface Result {
  id: number;
  tmdbId: number;
  title: string;
  type: string;
  poster: string;
  backdrop: string;
  release_date: string;
  vote_average: number;
}
