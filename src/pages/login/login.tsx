import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useNavigate } from "react-router";
import { User, Lock, Eye, EyeOff, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const loginSchema = z.object({
  username: z
    .string()
    .min(1, { message: "Username is required" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long" }),
  rememberMe: z.boolean(),
});

type LoginSchema = z.infer<typeof loginSchema>;

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginSchema) => {
    setIsSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: data.username,
          password: data.password,
          expiresInMins: 30,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Invalid credentials");
      }

      const result = await response.json();
      localStorage.setItem("accessToken", result.accessToken);
      setLoginSuccess(true);
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err: any) {
      setServerError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#09090b] text-[#fafafa] overflow-hidden px-4">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.08),transparent_40%)]" />
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="bottom-[20%] right-[10%] w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main card */}
      <div className="relative w-full max-w-md bg-[#09090b]/40 backdrop-blur-xl border border-white/[0.08] p-8 rounded-2xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)]">
        {/* Back button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-6 left-6 text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 text-xs font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>

        <div className="flex flex-col items-center mb-8 mt-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-center">Welcome back</h2>
          <p className="text-sm text-[#a1a1aa] mt-2">
            Enter your credentials to access your account
          </p>
        </div>

        {loginSuccess ? (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-bounce">
              ✓
            </div>
            <h3 className="text-lg font-semibold text-emerald-400">Login Successful!</h3>
            <p className="text-sm text-[#a1a1aa]">Redirecting to dashboard...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {serverError && (
              <div className="p-3.5 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium text-center">
                {serverError}
              </div>
            )}

            {/* Username Input */}
            <div className="space-y-2">
              <label htmlFor="username" className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-wider block">
                Username
              </label>
              <div className="relative group">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                <Input
                  id="username"
                  type="text"
                  placeholder="emilys"
                  className={`pl-10 bg-black/40 border-white/[0.08] hover:border-white/[0.15] focus-visible:ring-blue-500/30 focus-visible:border-blue-500 transition-all h-11 ${
                    errors.username ? "border-destructive/50 focus-visible:ring-destructive/20" : ""
                  }`}
                  {...register("username")}
                />
              </div>
              {errors.username && (
                <p className="text-xs text-destructive font-medium flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-destructive" />
                  {errors.username.message}
                </p>
              )}
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-wider block">
                  Password
                </label>
                {/* <a
                  href="#forgot"
                  onClick={(e) => e.preventDefault()}
                  className="text-xs text-blue-400 hover:text-blue-300 hover:underline transition-colors"
                >
                  Forgot password?
                </a> */}
              </div>
              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-blue-500 transition-colors" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className={`pl-10 pr-10 bg-black/40 border-white/[0.08] hover:border-white/[0.15] focus-visible:ring-blue-500/30 focus-visible:border-blue-500 transition-all h-11 ${
                    errors.password ? "border-destructive/50 focus-visible:ring-destructive/20" : ""
                  }`}
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-destructive font-medium flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-destructive" />
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me Checkbox */}
            {/* <div className="flex items-center space-x-2 py-1">
              <input
                id="rememberMe"
                type="checkbox"
                className="w-4 h-4 rounded border-white/[0.08] bg-black/40 text-blue-600 focus:ring-blue-500 focus:ring-offset-[#09090b]"
                {...register("rememberMe")}
              />
              <label
                htmlFor="rememberMe"
                className="text-xs text-[#a1a1aa] select-none cursor-pointer"
              >
                Keep me signed in for 30 days
              </label>
            </div> */}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium rounded-lg shadow-[0_4px_20px_rgba(168,85,247,0.2)] hover:shadow-[0_4px_25px_rgba(168,85,247,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </Button>

            {/* <div className="text-center pt-2">
              <p className="text-xs text-[#a1a1aa]">
                Don't have an account?{" "}
                <a href="#register" onClick={(e) => e.preventDefault()} className="text-blue-400 hover:text-blue-300 hover:underline transition-colors font-medium">
                  Create an account
                </a>
              </p>
            </div> */}
          </form>
        )}
      </div>
    </div>
  );
}
