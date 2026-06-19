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
}