import { useParams, useNavigate } from "react-router";
import { useMovieDetail } from "@/hooks/movies/useMovieDetail";
import { useMovieVideo } from "@/hooks/movies/useMovieVideo";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Star, Play, Heart, Loader2, Award, X } from "lucide-react";
import { useState } from "react";

export default function MoviesDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { movieDetail } = useMovieDetail(id || "");
  const { movieVideo } = useMovieVideo(id || "");
  const [isLiked, setIsLiked] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  if (!movieDetail) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="w-10 h-10 text-lime-500 animate-spin" />
          <p className="text-[#a1a1aa] text-sm font-medium">Loading movie details...</p>
        </div>
      </div>
    );
  }

  const posterUrl = movieDetail.poster_path
    ? `https://image.tmdb.org/t/p/w500${movieDetail.poster_path}`
    : "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500&auto=format&fit=crop";

  const ratingColor =
    movieDetail.vote_average >= 7
      ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
      : movieDetail.vote_average >= 5
      ? "text-amber-400 bg-amber-500/10 border-amber-500/20"
      : "text-rose-400 bg-rose-500/10 border-rose-500/20";

  // Filter YouTube video from TMDB response, fallback to first results index
  const trailerVideo = movieVideo?.find(video => video.site.toLowerCase() === "youtube") || movieVideo?.[0];

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#fafafa] overflow-hidden py-12 px-4 md:px-8 flex items-center justify-center">
      {/* Immersive blurred backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center filter blur-3xl opacity-15 scale-110 pointer-events-none transition-all duration-1000"
        style={{ backgroundImage: `url(${posterUrl})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/80 to-[#09090b]/40 pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl flex flex-col gap-6">
        {/* Navigation & Header Actions */}
        <div className="flex items-center justify-between">
          <Button
            onClick={() => navigate("/movies")}
            variant="ghost"
            className="text-[#a1a1aa] hover:text-[#fafafa] hover:bg-white/[0.06] transition-colors flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to movies
          </Button>

          <Button
            onClick={() => setIsLiked(!isLiked)}
            variant="ghost"
            size="icon"
            className={`rounded-full border border-white/[0.08] hover:bg-white/[0.06] transition-all cursor-pointer ${
              isLiked ? "text-rose-500 bg-rose-500/10 border-rose-500/20" : "text-[#a1a1aa]"
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
          </Button>
        </div>

        {/* Main Details Card */}
        <Card className="bg-[#09090b]/40 border-white/[0.08] backdrop-blur-xl shadow-2xl overflow-hidden rounded-2xl">
          <CardContent className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 p-6 md:p-8">
            
            {/* Left Column: Poster Image */}
            <div className="md:col-span-4 flex justify-center">
              <div className="relative group rounded-xl overflow-hidden shadow-2xl border border-white/[0.08] aspect-[2/3] w-full max-w-[320px] transition-transform duration-500 hover:scale-[1.02]">
                <img
                  src={posterUrl}
                  alt={movieDetail.original_title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                  {trailerVideo ? (
                    <Button 
                      onClick={() => setShowTrailer(true)}
                      size="sm" 
                      className="bg-lime-500 hover:bg-lime-600 text-black font-semibold gap-2 w-full shadow-lg shadow-lime-500/20 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      Watch Trailer
                    </Button>
                  ) : (
                    <Button 
                      disabled 
                      size="sm" 
                      className="bg-[#09090b]/80 text-[#a1a1aa] font-semibold gap-2 w-full border border-white/[0.08]"
                    >
                      Trailer Unavailable
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Information */}
            <div className="md:col-span-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Title */}
                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                    {movieDetail.original_title}
                  </h1>
                </div>

                {/* Badges / Metadata row */}
                <div className="flex flex-wrap items-center gap-3">
                  {/* Rating */}
                  <div className={`flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-semibold ${ratingColor}`}>
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{movieDetail.vote_average.toFixed(1)} Rating</span>
                  </div>

                  {/* Status */}
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-[#a1a1aa]">
                    <Award className="w-3.5 h-3.5" />
                    <span>{movieDetail.status}</span>
                  </div>
                </div>

                {/* Genres */}
                {movieDetail.genres && movieDetail.genres.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {movieDetail.genres.map((genre) => (
                      <span
                        key={genre.name}
                        className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-lime-500/10 text-lime-400 border border-lime-500/20"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                <hr className="border-white/[0.08]" />

                {/* Synopsis */}
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Synopsis
                  </h3>
                  <p className="text-base text-[#d4d4d8] leading-relaxed font-light font-sans">
                    {movieDetail.overview || "No synopsis available for this movie."}
                  </p>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/[0.08]">
                <Button className="flex-1 bg-gradient-to-r from-lime-500 to-emerald-500 hover:from-lime-400 hover:to-emerald-400 text-black font-bold h-11 rounded-xl shadow-lg shadow-lime-500/20 cursor-pointer">
                  <Play className="w-4 h-4 fill-current mr-2" />
                  Watch Movie Now
                </Button>
                {trailerVideo ? (
                  <Button
                    onClick={() => setShowTrailer(true)}
                    variant="outline"
                    className="flex-1 border-white/[0.08] hover:bg-white/[0.04] text-black font-semibold h-11 rounded-xl cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-current text-lime-400" />
                    Watch Trailer
                  </Button>
                ) : (
                  <Button
                    disabled
                    variant="outline"
                    className="flex-1 border-white/[0.08] opacity-50 text-black font-semibold h-11 rounded-xl"
                  >
                    Trailer Unavailable
                  </Button>
                )}
              </div>

            </div>

          </CardContent>
        </Card>
      </div>

      {/* Trailer Lightbox Modal */}
      {showTrailer && trailerVideo && (
        <div
          onClick={() => setShowTrailer(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl border border-white/[0.08] overflow-hidden shadow-2xl"
          >
            <Button
              onClick={() => setShowTrailer(false)}
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10 rounded-full bg-black/60 hover:bg-black/85 text-white hover:text-rose-400 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </Button>
            <iframe
              src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1`}
              title="Movie Trailer"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}