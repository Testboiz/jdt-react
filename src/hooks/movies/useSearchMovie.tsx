import { useState } from "react";
import { searchMovies, type Movie } from "../../service/movies";

export function useSearchMovie() {
    const [results, setResults] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    async function search(query: string) {
        if (!query.trim()) {
            setResults([]);
            return;
        }
        setLoading(true);
        try {
            const response = await searchMovies(query);
            if (response && response.results) {
                setResults(response.results);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return { results, loading, search };
}
