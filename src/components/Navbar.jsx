import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { Compass, Sun, Moon, LogIn, LogOut, User } from "lucide-react";
import { auth, loginWithGoogle, loginAsGuest, logoutUser } from "../services/firebase";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);
  const [authModal, setAuthModal] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      setAuthModal(false);
    } catch (err) {
      alert("Google Sign-In error: " + (err?.message || "Check Firebase Auth domains"));
    }
  };

  const handleGuest = async () => {
    try {
      await loginAsGuest();
      setAuthModal(false);
    } catch (err) {
      alert("Guest Sign-In error: " + (err?.message || "Enable Anonymous Auth in Firebase"));
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-obsidian/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5 text-lg font-black tracking-tight text-slate-900 dark:text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-obsidian shadow-md shadow-emerald-500/20">
                <Compass className="h-5 w-5" />
              </span>
              <span>ScenicStops</span>
            </Link>

            <span className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-emerald-500/10 px-3 py-1 text-[11px] font-medium tracking-wide text-slate-700 shadow-sm backdrop-blur-md dark:text-slate-300 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>
                Made by{" "}
                <strong className="bg-gradient-to-r from-emerald-500 to-cyan-400 bg-clip-text font-extrabold text-transparent">
                  Shashank Raiker
                </strong>
              </span>
            </span>
          </div>

          <nav className="flex items-center gap-3 sm:gap-5">
            <Link to="/create" className="text-xs font-bold text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 sm:text-sm">
              Plan Route
            </Link>
            <Link to="/my-trips" className="text-xs font-bold text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 sm:text-sm">
              My Trips
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="rounded-xl border border-slate-900/10 bg-white/80 p-2 text-slate-700 transition hover:border-emerald-500/40 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              {theme === "dark" ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>

            {user ? (
              <button
                type="button"
                onClick={logoutUser}
                className="flex items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/80 px-3 py-2 text-xs font-bold text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              >
                <LogOut className="h-3.5 w-3.5 text-rose-400" />
                {user.isAnonymous ? "Guest" : user.displayName?.split(" ")[0] || "Sign Out"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModal(true)}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-3.5 py-2 text-xs font-extrabold text-obsidian shadow-md shadow-emerald-500/20"
              >
                <LogIn className="h-3.5 w-3.5" /> Sign In
              </button>
            )}
          </nav>
        </div>
      </header>

      {authModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="glass-card w-full max-w-sm rounded-3xl p-6 text-center">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Sign in to ScenicStops</h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Save routes across devices or continue instantly as a guest.
            </p>
            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={handleGoogle}
                className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-3 text-xs font-extrabold text-obsidian"
              >
                Continue with Google
              </button>
              <button
                type="button"
                onClick={handleGuest}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-900/15 bg-white/70 py-3 text-xs font-bold text-slate-800 dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                <User className="h-3.5 w-3.5" /> Continue Instantly as Guest
              </button>
              <button
                type="button"
                onClick={() => setAuthModal(false)}
                className="pt-1 text-xs text-slate-500 hover:underline"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}