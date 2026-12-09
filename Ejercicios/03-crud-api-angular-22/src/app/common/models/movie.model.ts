export interface ApiResponseMovies {
  status: boolean
  data: Movie[]
  info: Info
}

export interface ApiResponseMovie {
  status: boolean;
  data: Movie;
}

export interface ApiResponseGenres {
  status: boolean;
  data: string[];
}

export interface Movie {
  _id: string
  title: string
  year: number
  director: string
  plot: string
  poster: string
  genres: string[]
  imdb: Imdb
}

export interface Imdb {
  rating: number
  votes: number
}

export interface Info {
  total: number
  pageSize: string
  page: string
}

export type MoviePayload = Omit<Movie, '_id'>;
