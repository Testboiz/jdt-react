import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router";
import { useSearchMovie } from "@/hooks/movies/useSearchMovie";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, Play, Star, Loader2, Film } from "lucide-react";

export function SearchPage() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("query") || "";
    const { results, loading, search } = useSearchMovie();
    const [inputValue, setInputValue] = useState(query);

    useEffect(() => {
        search(query);
    }, [query]);

    const handleSearchSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        if (inputValue.trim()) {
            setSearchParams({ query: inputValue.trim() });
        }
    };

    return (
        <div className="relative min-h-screen bg-[#09090b] text-[#fafafa] overflow-hidden py-12 px-4 md:px-8">
            {/* Ambient glows */}
            <div className="absolute inset-0 bg-gradient-to-br from-lime-500/10 via-emerald-500/5 to-[#09090b] pointer-events-none" />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-lime-500/10 border border-lime-500/20 text-lime-400">
                            <Film className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                                Search Movies
                            </h1>
                            <p className="text-xs text-[#a1a1aa] mt-0.5">Explore matches for "{query || "..."}"</p>
                        </div>
                    </div>
                    <div>
                        <Button
                            onClick={() => navigate("/movies")}
                            variant="ghost"
                            className="text-[#a1a1aa] hover:text-[#fafafa] hover:bg-white/[0.06] transition-colors flex items-center gap-2 cursor-pointer"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to movies
                        </Button>
                    </div>
                </div>

                {/* Search Bar Form */}
                <form onSubmit={handleSearchSubmit} className="flex gap-2 max-w-lg">
                    <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Search for movies..."
                        className="bg-white/[0.02] border-white/[0.08] focus:border-lime-500/50 focus:ring-lime-500/20 text-[#fafafa] placeholder-[#52525b] rounded-xl h-11 transition-all"
                    />
                    <Button
                        type="submit"
                        className="bg-gradient-to-r from-lime-500 to-emerald-500 hover:from-lime-400 hover:to-emerald-400 text-black font-bold h-11 px-5 rounded-xl shadow-lg shadow-lime-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
                    >
                        <Search className="w-4 h-4" />
                        Search
                    </Button>
                </form>

                {/* Results Section */}
                <div className="space-y-6">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-24 space-y-4">
                            <Loader2 className="w-10 h-10 text-lime-500 animate-spin" />
                            <p className="text-[#a1a1aa] text-sm">Searching CineVerse...</p>
                        </div>
                    ) : results.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center space-y-3">
                            <div className="p-4 rounded-full bg-white/[0.02] border border-white/[0.05] text-[#52525b]">
                                <Search className="w-10 h-10" />
                            </div>
                            <div>
                                <h3 className="text-base font-semibold text-[#fafafa]">No results found</h3>
                                <p className="text-xs text-[#a1a1aa] max-w-[280px] mx-auto mt-1">
                                    {query
                                        ? `We couldn't find any movie matching "${query}". Try searching for something else.`
                                        : "Type a movie title in the field above to start exploring."}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {results.map((movie) => {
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
                                            {movie.vote_average !== undefined && movie.vote_average > 0 && (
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
