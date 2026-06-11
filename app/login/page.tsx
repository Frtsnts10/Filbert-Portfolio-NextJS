"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase/config";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut
} from "firebase/auth";
import { Eye, EyeOff } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "react-hot-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // "keep user sign out" - automatically sign out when visiting login page
  useEffect(() => {
    signOut(auth).catch(console.error);
  }, []);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
        toast.success("Successfully created account!");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast.success("Successfully signed in!");
      }
      router.push("/dashboard");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err.message || "Authentication failed");
      setError(err.message || "Authentication failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setIsLoading(true);
    setError("");
    const provider = new GoogleAuthProvider();
    
    try {
      await signInWithPopup(auth, provider);
      toast.success("Successfully signed in with Google!");
      router.push("/dashboard");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error("Google Auth Error:", err);
      if (err.code === "auth/popup-closed-by-user") {
        return;
      }
      toast.error(err.message || "Google authentication failed");
      setError(err.message || "Google authentication failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] px-6">
      <div className="w-full max-w-md p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2 font-display">
            <span style={{ color: "var(--accent-green)" }}>admin</span>@filbert
          </h1>
          <p className="text-sm text-white/50 font-mono">
            {isSignUp ? "Create a new account" : "Authenticate to continue"}
          </p>
        </div>

        <button
          onClick={handleGoogleAuth}
          disabled={isLoading}
          className="w-full mb-6 flex items-center justify-center gap-3 bg-white text-black rounded-lg px-4 py-2.5 text-sm font-semibold hover:bg-white/90 transition-colors disabled:opacity-50"
        >
          <FcGoogle size={20} />
          {isSignUp ? "Sign up with Google" : "Sign in with Google"}
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 border-t border-white/10"></div>
          <span className="text-xs text-white/40 font-mono uppercase">or email</span>
          <div className="flex-1 border-t border-white/10"></div>
        </div>

        <form onSubmit={handleEmailAuth} className="flex flex-col gap-4 font-mono">
          <div>
            <label className="text-xs text-white/60 mb-1 block" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
              className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-green)] transition-colors"
            />
          </div>
          <div>
            <label className="text-xs text-white/60 mb-1 block" htmlFor="password">
              Password
            </label>
            <div className="relative w-full">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-black/30 border border-white/10 rounded-lg pl-4 pr-12 py-2.5 text-sm focus:outline-none focus:border-[var(--accent-green)] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-[var(--accent-green)] transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-4 w-full py-2.5 rounded-lg text-sm font-semibold transition-all disabled:opacity-50"
            style={{
              background: "rgba(0,255,136,0.12)",
              color: "var(--accent-green)",
              border: "1px solid rgba(0,255,136,0.3)",
            }}
          >
            $ {isSignUp ? "sign_up" : "login"}
          </button>
          
          {error && (
            <p className="mt-2 text-xs text-center text-red-400">
              {error}
            </p>
          )}
        </form>
      </div>

      <div className="mt-6 text-center font-mono text-sm text-white/50">
        {isSignUp ? "Already have an account?" : "Don't have an account?"}
        <button
          onClick={() => {
            setIsSignUp(!isSignUp);
            setError("");
          }}
          className="ml-2 text-[var(--accent-green)] hover:underline"
        >
          {isSignUp ? "Sign In" : "Sign Up"}
        </button>
      </div>
    </div>
  );
}
