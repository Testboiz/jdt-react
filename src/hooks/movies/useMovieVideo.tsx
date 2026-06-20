import type { MovieVideo } from "@/service/movies";
import { getTrailer } from "@/service/movies/api";
import { useEffect, useState } from "react";

export function useMovieVideo(id: string){
    const [movieVideo, setMovieVideo] = useState<MovieVideo[]>();
        async function getMovieDetail(id: string) {
            try {
                const response = await getTrailer(id);
                if (response) {
                    setMovieVideo(response.results);
                }
            } catch (error) {
                console.error(error);
            }
        }
        useEffect(() => {
            getMovieDetail(id);
        }, []);
    
        return {movieVideo};
        
}