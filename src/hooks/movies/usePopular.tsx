import { useEffect, useState } from "react";
import { getPopularMovies, type Movie } from "../../service/movies";

export function usePopular(){
    const [popularMovie, setPopularMovie] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    
    async function getPopularMovie() {
        try {
            const response = await getPopularMovies();
            if (response && response.results) {
                setPopularMovie(response.results);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        getPopularMovie();
    }, []);

    return {popularMovie, loading};
}