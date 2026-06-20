export interface ResponseData {
    page: any;
    total_results: number;
    total_pages: number;
    results: Movie[];
}

export interface Movie {
    id: number;
    overview: string;
    original_title: string;
    poster_path: string;
    vote_average?: number;
}

export interface Genres {
    name: string;
}

export interface MovieDetail {
    id: number;
    original_title: string;
    overview: string;
    poster_path: string;
    vote_average: number;
    status: string;
    genres: Genres[];
}

export interface ResponseVideo {
    id: number;
    results: MovieVideo[];
}

export interface MovieVideo {
    id: string;
    name: string;
    key: string;
    site: string;
    published_at: string;
}
