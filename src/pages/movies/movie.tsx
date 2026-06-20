import { useEffect, useState } from "react";
import { ACCESS_TOKEN, BASE_URL } from "../../constatnts/constants";
import { usePopular } from "../../hooks/movies/usePopular";
import { useNavigate } from "react-router";

export function MoviePage(){
    const [nowPlayingList, setNowPlayingList] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const popularMovie = usePopular();
    const navigate = useNavigate();
    const movies = popularMovie.popularMovie;

    function getNowPlaying(page :number){
        fetch(BASE_URL + `movie/now_playing?page=${page}&language=en-US`, {
            method: "get",
            headers: {
                accept: "application/json",
                Authorization : `Bearer ${ACCESS_TOKEN}`,
            }
        })
        .then((res) => res.json()
        .then((response) => setNowPlayingList(response.results))
        .finally(()=> setLoading(false)));

    }

    useEffect(() => {
        getNowPlaying(1);
        return () => {
        }
    },[])

    return <>
        <div className="flex flex-col items-center gap-6 p-8 min-h-screen">
            <h1 className="text-3xl font-bold">Now Playing</h1>
            {loading? <></> : nowPlayingList.map((el, _) => {
                return (
                    <div onClick={() => navigate(`/movies/${el.id}`)}  key={el.id} className="max-w-sm p-6 bg-white rounded-xl shadow-lg dark:bg-gray-800">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{el.original_title}</h3>
                        <p className="text-gray-600 dark:text-gray-300">{el.overview}</p>
                    </div>
                )
            })}
            <h1 className="text-3xl font-bold">Popular Movies</h1>
            {movies.map((movie) => (
                <div onClick={() => navigate(`/movies/${movie.id}`)} className="max-w-sm bg-white rounded-xl shadow-lg overflow-hidden dark:bg-gray-800">
                    <div className="h-48 bg-gradient-to-br from-lime-500 to-lime-600">
                    <img
                        src={"https://image.tmdb.org/t/p/w500" + movie.poster_path}
                        alt={movie.original_title}
                        className="w-full h-full object-fill"
                    />
                    </div>
                    <div className="p-6 bg-white dark:bg-gray-800">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {movie.original_title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300">
                        {movie.overview}
                    </p>
                    </div>
                </div>
            ))}
        </div>
    </>
}