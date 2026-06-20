import { useEffect, useState } from "react";
import { ACCESS_TOKEN, BASE_URL } from "../../constatnts/constants";
import { usePopular } from "../../hooks/movies/usePopular";
import { useTopRated } from "../../hooks/movies/useTopRated";
import { useUpcoming } from "../../hooks/movies/useUpcoming";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Film, Play, Star, Loader2, Search } from "lucide-react";

export function MoviePage() {
    const [nowPlayingList, setNowPlayingList] = useState<any[]>([]);
    const [nowPlayingLoading, setNowPlayingLoading] = useState<boolean>(true);
    const popularMovie = usePopular();
    const topRated = useTopRated();
    const upcoming = useUpcoming();
    const navigate = useNavigate();
    const [searchVal, setSearchVal] = useState("");
    
    const movies = popularMovie.popularMovie;
    const popularLoading = popularMovie.loading;

    const topRatedMovies = topRated.topRatedMovie;
    const topRatedLoading = topRated.loading;

    const upcomingMovies = upcoming.upcomingMovie;
    const upcomingLoading = upcoming.loading;

    function getNowPlaying(page :number){
        fetch(BASE_URL + `movie/now_playing?page=${page}&language=en-US`, {
            method: "get",
            headers: {
                accept: "application/json",
                Authorization : `Bearer ${ACCESS_TOKEN}`,
            }
        })
        .then((res) => res.json())
        .then((response) => setNowPlayingList(response.results))
        .finally(()=> setNowPlayingLoading(false));
    }

    useEffect(() => {
        getNowPlaying(1);
        return () => {
        }
    },[])

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchVal.trim()) {
            navigate(`/movies/search?query=${encodeURIComponent(searchVal.trim())}`);
        }
    };

    return (
        <div className="relative min-h-screen bg-[#09090b] text-[#fafafa] overflow-hidden py-12 px-4 md:px-8">
            {/* Ambient glows */}
            <div className="absolute inset-0 bg-gradient-to-br from-lime-500/10 via-emerald-500/5 to-[#09090b] pointer-events-none" />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/[0.08] pb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-lime-500/10 border border-lime-500/20 text-lime-400">
                            <Film className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                                CineVerse
                            </h1>
                            <p className="text-xs text-[#a1a1aa] mt-0.5">Explore now playing, popular, top rated, and upcoming movies</p>
                        </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
                        {/* Search Bar Form */}
                        <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full sm:w-72">
                            <Input
                                value={searchVal}
                                onChange={(e) => setSearchVal(e.target.value)}
                                placeholder="Search movies..."
                                className="bg-white/[0.02] border-white/[0.08] focus:border-lime-500/50 focus:ring-lime-500/20 text-[#fafafa] placeholder-[#52525b] rounded-xl h-9 transition-all text-xs"
                            />
                            <Button
                                type="submit"
                                size="sm"
                                className="bg-gradient-to-r from-lime-500 to-emerald-500 hover:from-lime-400 hover:to-emerald-400 text-black font-bold h-9 px-3.5 rounded-xl shadow-lg shadow-lime-500/20 flex items-center justify-center gap-1.5 cursor-pointer transition-all hover:scale-[1.01]"
                            >
                                <Search className="w-3.5 h-3.5" />
                                Search
                            </Button>
                        </form>
                        
                        <Button
                            onClick={() => navigate("/")}
                            variant="ghost"
                            size="sm"
                            className="text-[#a1a1aa] hover:text-[#fafafa] hover:bg-white/[0.06] h-9 transition-colors flex items-center gap-2 cursor-pointer justify-center"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to menu
                        </Button>
                    </div>
                </div>

                {/* Now Playing Section */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="w-1.5 h-6 bg-lime-500 rounded-full"></span>
                        Now Playing
                    </h2>

                    {nowPlayingLoading ? (
                        <div className="flex flex-col items-center justify-center py-16 space-y-4">
                            <Loader2 className="w-8 h-8 text-lime-500 animate-spin" />
                            <p className="text-[#a1a1aa] text-xs">Loading releases...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {nowPlayingList.map((movie) => {
                                const posterUrl = movie.poster_path
                                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                    : "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500&auto=format&fit=crop";

                                return (
                                    <div
                                        onClick={() => navigate(`/movies/${movie.id}`)}
                                        key={movie.id}
                                        className="group relative flex flex-col bg-[#09090b]/40 border border-white/[0.08] rounded-2xl overflow-hidden shadow-xl hover:shadow-lime-500/5 hover:border-white/[0.15] hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-pointer"
                                    >
                                        <div className="relative aspect-[2/3] w-full overflow-hidden bg-white/[0.02]">
                                            <img
                                                src={posterUrl}
                                                alt={movie.original_title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-60" />
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                                                <div className="p-3 rounded-full bg-lime-500 text-black shadow-lg shadow-lime-500/30 transform scale-90 group-hover:scale-100 transition-all duration-300">
                                                    <Play className="w-5 h-5 fill-current" />
                                                </div>
                                            </div>
                                            {movie.vote_average && (
                                                <div className="absolute top-3 right-3 flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-black/60 border border-white/[0.08] text-[10px] font-semibold text-lime-400">
                                                    <Star className="w-3 h-3 fill-current animate-pulse" />
                                                    <span>{movie.vote_average.toFixed(1)}</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4 flex-1 flex flex-col justify-between">
                                            <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-lime-400 transition-colors text-[#fafafa]">
                                                {movie.original_title}
                                            </h3>
                                            <p className="text-xs text-[#a1a1aa] line-clamp-2 mt-1.5 font-light leading-relaxed">
                                                {movie.overview || "No overview available."}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Popular Movies Section */}
                <div className="space-y-6 pt-6 border-t border-white/[0.04]">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="w-1.5 h-6 bg-lime-500 rounded-full"></span>
                        Popular Movies
                    </h2>

                    {popularLoading ? (
                        <div className="flex flex-col items-center justify-center py-16 space-y-4">
                            <Loader2 className="w-8 h-8 text-lime-500 animate-spin" />
                            <p className="text-[#a1a1aa] text-xs">Loading popular titles...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {movies.map((movie) => {
                                const posterUrl = movie.poster_path
                                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                    : "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500&auto=format&fit=crop";

                                return (
                                    <div
                                        onClick={() => navigate(`/movies/${movie.id}`)}
                                        key={movie.id}
                                        className="group relative flex flex-col bg-[#09090b]/40 border border-white/[0.08] rounded-2xl overflow-hidden shadow-xl hover:shadow-lime-500/5 hover:border-white/[0.15] hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-pointer"
                                    >
                                        <div className="relative aspect-[2/3] w-full overflow-hidden bg-white/[0.02]">
                                            <img
                                                src={posterUrl}
                                                alt={movie.original_title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-60" />
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                                                <div className="p-3 rounded-full bg-lime-500 text-black shadow-lg shadow-lime-500/30 transform scale-90 group-hover:scale-100 transition-all duration-300">
                                                    <Play className="w-5 h-5 fill-current" />
                                                </div>
                                            </div>
                                            {movie.vote_average && (
                                                <div className="absolute top-3 right-3 flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-black/60 border border-white/[0.08] text-[10px] font-semibold text-lime-400">
                                                    <Star className="w-3 h-3 fill-current animate-pulse" />
                                                    <span>{movie.vote_average.toFixed(1)}</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4 flex-1 flex flex-col justify-between">
                                            <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-lime-400 transition-colors text-[#fafafa]">
                                                {movie.original_title}
                                            </h3>
                                            <p className="text-xs text-[#a1a1aa] line-clamp-2 mt-1.5 font-light leading-relaxed">
                                                {movie.overview || "No overview available."}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Top Rated Movies Section */}
                <div className="space-y-6 pt-6 border-t border-white/[0.04]">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="w-1.5 h-6 bg-lime-500 rounded-full"></span>
                        Top Rated Movies
                    </h2>

                    {topRatedLoading ? (
                        <div className="flex flex-col items-center justify-center py-16 space-y-4">
                            <Loader2 className="w-8 h-8 text-lime-500 animate-spin" />
                            <p className="text-[#a1a1aa] text-xs">Loading top rated titles...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {topRatedMovies.map((movie) => {
                                const posterUrl = movie.poster_path
                                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                    : "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500&auto=format&fit=crop";

                                return (
                                    <div
                                        onClick={() => navigate(`/movies/${movie.id}`)}
                                        key={movie.id}
                                        className="group relative flex flex-col bg-[#09090b]/40 border border-white/[0.08] rounded-2xl overflow-hidden shadow-xl hover:shadow-lime-500/5 hover:border-white/[0.15] hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-pointer"
                                    >
                                        <div className="relative aspect-[2/3] w-full overflow-hidden bg-white/[0.02]">
                                            <img
                                                src={posterUrl}
                                                alt={movie.original_title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-60" />
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                                                <div className="p-3 rounded-full bg-lime-500 text-black shadow-lg shadow-lime-500/30 transform scale-90 group-hover:scale-100 transition-all duration-300">
                                                    <Play className="w-5 h-5 fill-current" />
                                                </div>
                                            </div>
                                            {movie.vote_average && (
                                                <div className="absolute top-3 right-3 flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-black/60 border border-white/[0.08] text-[10px] font-semibold text-lime-400">
                                                    <Star className="w-3 h-3 fill-current animate-pulse" />
                                                    <span>{movie.vote_average.toFixed(1)}</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4 flex-1 flex flex-col justify-between">
                                            <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-lime-400 transition-colors text-[#fafafa]">
                                                {movie.original_title}
                                            </h3>
                                            <p className="text-xs text-[#a1a1aa] line-clamp-2 mt-1.5 font-light leading-relaxed">
                                                {movie.overview || "No overview available."}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Upcoming Movies Section */}
                <div className="space-y-6 pt-6 border-t border-white/[0.04]">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="w-1.5 h-6 bg-lime-500 rounded-full"></span>
                        Upcoming Movies
                    </h2>

                    {upcomingLoading ? (
                        <div className="flex flex-col items-center justify-center py-16 space-y-4">
                            <Loader2 className="w-8 h-8 text-lime-500 animate-spin" />
                            <p className="text-[#a1a1aa] text-xs">Loading upcoming releases...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {upcomingMovies.map((movie) => {
                                const posterUrl = movie.poster_path
                                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                    : "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500&auto=format&fit=crop";

                                return (
                                    <div
                                        onClick={() => navigate(`/movies/${movie.id}`)}
                                        key={movie.id}
                                        className="group relative flex flex-col bg-[#09090b]/40 border border-white/[0.08] rounded-2xl overflow-hidden shadow-xl hover:shadow-lime-500/5 hover:border-white/[0.15] hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 cursor-pointer"
                                    >
                                        <div className="relative aspect-[2/3] w-full overflow-hidden bg-white/[0.02]">
                                            <img
                                                src={posterUrl}
                                                alt={movie.original_title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-60" />
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                                                <div className="p-3 rounded-full bg-lime-500 text-black shadow-lg shadow-lime-500/30 transform scale-90 group-hover:scale-100 transition-all duration-300">
                                                    <Play className="w-5 h-5 fill-current" />
                                                </div>
                                            </div>
                                            {movie.vote_average && (
                                                <div className="absolute top-3 right-3 flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-black/60 border border-white/[0.08] text-[10px] font-semibold text-lime-400">
                                                    <Star className="w-3 h-3 fill-current animate-pulse" />
                                                    <span>{movie.vote_average.toFixed(1)}</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-4 flex-1 flex flex-col justify-between">
                                            <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-lime-400 transition-colors text-[#fafafa]">
                                                {movie.original_title}
                                            </h3>
                                            <p className="text-xs text-[#a1a1aa] line-clamp-2 mt-1.5 font-light leading-relaxed">
                                                {movie.overview || "No overview available."}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}