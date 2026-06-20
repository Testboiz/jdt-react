import { useEffect, useState } from "react";
import { getPopularMovies, type Movie } from "../../service/movies";

export function usePopular(){
    const [popularMovie, setPopularMovie] = useState<Movie[]>([]);
    
    async function getPopularMovie() {
        try {
            const response = await getPopularMovies();
            if (response && response.results) {
                setPopularMovie(response.results);
            }
        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        getPopularMovie();
    }, []);

    return {popularMovie};
}