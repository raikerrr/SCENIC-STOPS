import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { Compass, Plus, FolderHeart, LogIn, LogOut, Sun, Moon, UserCheck } from "lucide-react";
import { auth, signInWithGoogle, signInAsGuest, logOut } from "../services/firebase";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setAuthOpen(false);
        setAuthError("");
      }
    });
    return () => unsub();
  }, []);

  const handleGoogleLogin = async () => {
    setAuthError("");
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error(err);
      setAuthError("Popup blocked or domain not yet authorized in Firebase. Try Quick Guest Mode below!");
    }
  };

  const handleGuestLogin = async () => {
    setAuthError("");
    try {
      await signInAsGuest();
    } catch (err) {
      console.error(err);
      setAuthError("Enable Anonymous or Google provider in Firebase Authentication.");
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-slate-900/10 bg-white/70 backdrop-blur-2xl transition-colors dark:border-white/10 dark:bg-obsidian/75">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-obsidian shadow-lg shadow-emerald-500/25">
              <Compass className="h-6 w-6" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Scenic<span className="text-emerald-500 dark:text-emerald-400">Stops</span>
            </span>
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Light / Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/10 bg-white/80 text-slate-700 shadow-sm transition hover:scale-105 dark:border-white/15 dark:bg-white/5 dark:text-amber-300"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4 text-slate-800" />}
            </button>

            <Link
              to="/create"
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-3.5 py-2.5 text-xs font-bold text-obsidian shadow-md shadow-emerald-500/20 transition hover:brightness-110 sm:text-sm"
            >
              <Plus className="h-4 w-4" /> Plan Route
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/my-trips"
                  className="flex items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-emerald-500/50 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 sm:text-sm"
                >
                  <FolderHeart className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                  <span className="hidden sm:inline">My Trips</span>
                </Link>

                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="Profile"
                    className="h-9 w-9 rounded-xl border border-emerald-400/50 object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-xs font-bold text-emerald-600 dark:text-emerald-300">
                    G
                  </div>
                )}

                <button
                  onClick={logOut}
                  title="Sign Out"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-white/80 text-slate-500 transition hover:text-rose-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-900/15 bg-white/80 px-3.5 py-2.5 text-xs font-semibold text-slate-900 transition hover:border-cyan-500 dark:border-white/15 dark:bg-white/5 dark:text-white sm:text-sm"
              >
                <LogIn className="h-4 w-4 text-cyan-600 dark:text-cyan-400" /> Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Easy One-Click Login Glass Modal */}
      {authOpen && (
        <div
          onClick={() => setAuthOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-md rounded-3xl p-7 text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-obsidian shadow-lg">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
              Welcome to ScenicStops
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Sign in with one click to save routes to your profile and access them from any device.
            </p>

            {authError && (
              <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-300">
                {authError}
              </div>
            )}

            <div className="mt-6 space-y-3">
              <button
                onClick={handleGoogleLogin}
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-3.5 text-sm font-bold text-obsidian shadow-lg shadow-emerald-500/20 transition hover:brightness-110"
              >
                Continue with Google
              </button>

              <button
                onClick={handleGuestLogin}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-900/15 bg-white/70 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
              >
                <UserCheck className="h-4 w-4 text-emerald-500" /> Continue Instantly as Guest
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
