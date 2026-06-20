import { useEffect, useState } from "react";
import { getUpcomingMovies, type Movie } from "../../service/movies";

export function useUpcoming(){
    const [upcomingMovie, setUpcomingMovie] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    
    async function getUpcomingMovie() {
        try {
            const response = await getUpcomingMovies();
            if (response && response.results) {
                setUpcomingMovie(response.results);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        getUpcomingMovie();
    }, []);

    return {upcomingMovie, loading};
}
