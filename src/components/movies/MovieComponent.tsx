import type { Movie } from "../../service/movies";

interface Props {
    movie: Movie
}

export function MoviesComponent({movie} : Props ){
    return (
        <div className="w-full flex items-center cursor-pointer">
            <div className="flex-flex-col">
                <img src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`} alt="movie" width={50} height={50} />
                <div className="flex">
                    <h4>{movie.original_title}</h4>
                </div>
            </div>
        </div>
    )
}