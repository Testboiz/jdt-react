import { useEffect, useState } from "react";
import { getTopRatedMovies, type Movie } from "../../service/movies";

export function useTopRated(){
    const [topRatedMovie, setTopRatedMovie] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    
    async function getTopRatedMovie() {
        try {
            const response = await getTopRatedMovies();
            if (response && response.results) {
                setTopRatedMovie(response.results);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        getTopRatedMovie();
    }, []);

    return {topRatedMovie, loading};
}
