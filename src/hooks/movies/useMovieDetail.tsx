import { getDetail, type MovieDetail } from "@/service/movies";
import { useEffect, useState } from "react";

export function useMovieDetail(id: string){
    const [movieDetail, setMovieDetail] = useState<MovieDetail>();
        async function getMovieDetail(id: string) {
            try {
                const response = await getDetail(id);
                if (response) {
                    setMovieDetail(response);
                }
            } catch (error) {
                console.error(error);
            }
        }
        useEffect(() => {
            getMovieDetail(id);
        }, []);
    
        return {movieDetail};
        
}