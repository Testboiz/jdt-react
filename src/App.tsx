import { useNavigate } from "react-router"
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./components/ui/card";
import { User, ClipboardList, Film, LogOut, LogIn, Sparkles } from "lucide-react";

function App() {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("accessToken");

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    navigate("/");
  };

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#fafafa] overflow-hidden py-12 px-4 flex items-center justify-center">
      {/* Immersive glowing circles */}
      <div className="absolute inset-0 bg-gradient-to-br from-lime-500/10 via-emerald-500/5 to-[#09090b] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-xl flex flex-col gap-6">
        
        {!isAuthenticated ? (
          /* Unauthenticated Landing Portal */
          <Card className="bg-[#09090b]/40 border-white/[0.08] backdrop-blur-xl shadow-2xl overflow-hidden rounded-2xl p-6 md:p-8 text-center space-y-6">
            <div className="flex flex-col items-center space-y-3">
              <div className="p-3 rounded-2xl bg-lime-500/10 border border-lime-500/20 text-lime-400">
                <Sparkles className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                JDT Workspace
              </h1>
              <p className="text-xs text-[#a1a1aa] max-w-[280px] leading-relaxed">
                Welcome to your development sandbox. Sign in to access your dashboard, tasks, and media applications.
              </p>
            </div>

            <Button 
              onClick={() => navigate("/login")} 
              className="w-full h-12 text-sm font-semibold rounded-xl bg-gradient-to-r from-lime-500 to-emerald-500 hover:from-lime-400 hover:to-emerald-400 text-black shadow-lg shadow-lime-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
            >
              <LogIn className="w-4 h-4 stroke-[2.5]" />
              Enter Workspace
            </Button>
          </Card>
        ) : (
          /* Authenticated Dashboard Menu */
          <Card className="bg-[#09090b]/40 border-white/[0.08] backdrop-blur-xl shadow-2xl overflow-hidden rounded-2xl">
            <CardHeader className="border-b border-white/[0.08] pb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-lime-500/10 border border-lime-500/20 text-lime-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <CardTitle className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                    Workspace Hub
                  </CardTitle>
                  <CardDescription className="text-[#a1a1aa] text-xs">
                    Quick access to your deployed modules
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 gap-4">
                {/* CV navigation item */}
                <div 
                  onClick={() => navigate("/cv")}
                  className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all cursor-pointer group"
                >
                  <div className="p-2 rounded-lg bg-white/[0.04] text-[#a1a1aa] group-hover:text-lime-400 group-hover:bg-lime-500/10 border border-white/[0.06] transition-colors animate-all">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-[#fafafa] group-hover:text-lime-400 transition-colors">Candidate CV</h3>
                    <p className="text-xs text-[#a1a1aa] mt-1 font-light leading-relaxed">
                      Review developer qualifications, professional career experiences, and studies.
                    </p>
                  </div>
                </div>

                {/* Todo navigation item */}
                <div 
                  onClick={() => navigate("/todo")}
                  className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all cursor-pointer group"
                >
                  <div className="p-2 rounded-lg bg-white/[0.04] text-[#a1a1aa] group-hover:text-lime-400 group-hover:bg-lime-500/10 border border-white/[0.06] transition-colors animate-all">
                    <ClipboardList className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-[#fafafa] group-hover:text-lime-400 transition-colors">Todo Workspace</h3>
                    <p className="text-xs text-[#a1a1aa] mt-1 font-light leading-relaxed">
                      Create, toggle, filter, and track status of current items in your daily todo list.
                    </p>
                  </div>
                </div>

                {/* Movies navigation item */}
                <div 
                  onClick={() => navigate("/movies")}
                  className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all cursor-pointer group"
                >
                  <div className="p-2 rounded-lg bg-white/[0.04] text-[#a1a1aa] group-hover:text-lime-400 group-hover:bg-lime-500/10 border border-white/[0.06] transition-colors animate-all">
                    <Film className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-[#fafafa] group-hover:text-lime-400 transition-colors">CineVerse Portal</h3>
                    <p className="text-xs text-[#a1a1aa] mt-1 font-light leading-relaxed">
                      Discover new releases, popular hits, and see specific movie details or trailers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Logout Area */}
              <div className="pt-4 border-t border-white/[0.08] flex justify-end">
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all font-semibold rounded-lg text-xs h-9 cursor-pointer flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Log out of session
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

export default App;
