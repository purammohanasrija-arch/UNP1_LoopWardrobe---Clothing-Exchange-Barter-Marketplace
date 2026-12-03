import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
  User as UserIcon,
  UserPlus,
  AlertCircle,
  Sparkles
} from "lucide-react";
import { useApp } from "../context/AppContext";
const LoginPage = () => {
  const {
    users,
    authNotice,
    clearAuthNotice,
    loginWithGoogle,
    loginWithPassword,
    registerAccount,
    signInDemoSwapper,
    getAdminStatus,
    claimAdminPasscode,
    loginAsAdmin,
    setCurrentPage
  } = useApp();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [neighborhood, setNeighborhood] = useState("Williamsburg");
  const [location, setLocation] = useState("Brooklyn, NY");
  const [bio, setBio] = useState("");
  const [adminPasscode, setAdminPasscode] = useState("");
  const [adminStatus, setAdminStatus] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const demoSwappers = users.filter((u) => !u.isAdmin && u.status !== "suspended").slice(0, 3);
  useEffect(() => {
    if (mode === "admin") {
      void getAdminStatus().then(setAdminStatus).catch(() => {
      });
    }
  }, [getAdminStatus, mode]);
  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Google sign-in failed.");
    } finally {
      setSubmitting(false);
    }
  };
  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      await loginWithPassword(email, password);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  };
  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    if (password.length < 8) {
      setErrorMsg("Password must be at least 8 characters.");
      return;
    }
    setSubmitting(true);
    try {
      await registerAccount({
        name,
        email,
        password,
        neighborhood,
        location,
        bio
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };
  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const needsClaim = adminStatus && !adminStatus.configuredByEnv && !adminStatus.claimed;
      if (needsClaim) {
        await claimAdminPasscode(adminPasscode);
      } else {
        await loginAsAdmin(adminPasscode);
      }
      setCurrentPage("admin");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Admin authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };
  const handleDemoSignIn = async (userId) => {
    setErrorMsg(null);
    setSubmitting(true);
    try {
      await signInDemoSwapper(userId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Demo sign-in failed.");
    } finally {
      setSubmitting(false);
    }
  };
  return <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button
    onClick={() => {
      clearAuthNotice();
      setCurrentPage("browse");
    }}
    className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950 transition mb-6"
  >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Marketplace</span>
      </button>

      {authNotice && <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between gap-3">
          <span>{authNotice}</span>
          <button
    onClick={clearAuthNotice}
    className="text-emerald-700 font-semibold hover:underline shrink-0"
  >
            Dismiss
          </button>
        </div>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {
    /* Left Auth Card */
  }
        <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-1">
              <ArrowLeftRight className="w-4 h-4" />
              <span>LoopWardrobe Member Access</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
              {mode === "login" ? "Sign In to Your Wardrobe" : mode === "register" ? "Create a Swapper Account" : "Moderator & Admin Access"}
            </h1>
            <p className="text-xs text-stone-500 mt-1">
              Trade garments directly with verified NYC swappers without monetary transactions.
            </p>
          </div>

          {
    /* Mode Tabs */
  }
          <div className="flex p-1 bg-stone-100 rounded-xl text-xs font-semibold">
            <button
    type="button"
    onClick={() => {
      setMode("login");
      setErrorMsg(null);
    }}
    className={`flex-1 py-2 rounded-lg transition ${mode === "login" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"}`}
  >
              Sign In
            </button>
            <button
    type="button"
    onClick={() => {
      setMode("register");
      setErrorMsg(null);
    }}
    className={`flex-1 py-2 rounded-lg transition ${mode === "register" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"}`}
  >
              Register
            </button>
            <button
    type="button"
    onClick={() => {
      setMode("admin");
      setErrorMsg(null);
    }}
    className={`flex-1 py-2 rounded-lg transition ${mode === "admin" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600"}`}
  >
              Admin Portal
            </button>
          </div>

          {errorMsg && <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>}

          {(mode === "login" || mode === "register") && <div className="space-y-4">
              <button
    type="button"
    disabled={submitting}
    onClick={handleGoogleSignIn}
    className="w-full py-2.5 px-4 rounded-xl bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2.5 shadow-xs disabled:opacity-50"
  >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
    fill="#4285F4"
    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
  />
                  <path
    fill="#34A853"
    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
  />
                  <path
    fill="#FBBC05"
    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
  />
                  <path
    fill="#EA4335"
    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="relative flex items-center py-0.5">
                <div className="flex-grow border-t border-stone-200" />
                <span className="shrink mx-3 text-[11px] font-medium uppercase tracking-wider text-stone-400">
                  or with email
                </span>
                <div className="flex-grow border-t border-stone-200" />
              </div>
            </div>}

          {mode === "login" && <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
    type="email"
    required
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="you@example.com"
    className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
    type="password"
    required
    minLength={8}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Minimum 8 characters"
    className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
  />
                </div>
              </div>

              <button
    type="submit"
    disabled={submitting}
    className="w-full py-3 rounded-xl bg-emerald-700 text-white text-xs sm:text-sm font-semibold hover:bg-emerald-600 disabled:opacity-50 transition"
  >
                {submitting ? "Signing In..." : "Sign In"}
              </button>
            </form>}

          {mode === "register" && <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
    type="text"
    required
    minLength={2}
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Jordan Blake"
    className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
  />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Email Address *
                  </label>
                  <input
    type="email"
    required
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="jordan@example.com"
    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Password (min 8 characters) *
                </label>
                <input
    type="password"
    required
    minLength={8}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Create a strong password"
    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
  />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Neighborhood *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
    type="text"
    required
    value={neighborhood}
    onChange={(e) => setNeighborhood(e.target.value)}
    placeholder="Greenpoint, SoHo, Astoria..."
    className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
  />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    City / Borough
                  </label>
                  <input
    type="text"
    value={location}
    onChange={(e) => setLocation(e.target.value)}
    placeholder="Brooklyn, NY"
    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Wardrobe Style & Fit Notes
                </label>
                <textarea
    rows={2}
    value={bio}
    onChange={(e) => setBio(e.target.value)}
    placeholder="Sizes you wear, favorite fabrics, and items you love swapping..."
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
  />
              </div>

              <button
    type="submit"
    disabled={submitting}
    className="w-full py-3 rounded-xl bg-emerald-700 text-white text-xs sm:text-sm font-semibold hover:bg-emerald-600 disabled:opacity-50 transition flex items-center justify-center gap-2"
  >
                <UserPlus className="w-4 h-4" />
                <span>{submitting ? "Creating Account..." : "Create Swapper Account"}</span>
              </button>
            </form>}

          {mode === "admin" && <form onSubmit={handleAdminSubmit} className="space-y-4">
              <div className="p-4 rounded-xl bg-stone-900 text-stone-200 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {adminStatus && !adminStatus.configuredByEnv && !adminStatus.claimed ? "First-Run Moderator Setup" : "Moderator Authentication"}
                  </span>
                </div>
                <p className="text-stone-400 leading-relaxed">
                  {adminStatus && !adminStatus.configuredByEnv && !adminStatus.claimed ? "No server ADMIN_PASSCODE is configured yet. Claim the administrator account below by setting an initial moderator passcode (min 8 characters)." : "Enter your administrator passcode to open the Trust, Dispute Mediation, and Analytics Hub."}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  {adminStatus && !adminStatus.configuredByEnv && !adminStatus.claimed ? "Set New Admin Passcode (min 8 characters)" : "Admin Passcode"}
                </label>
                <input
    type="password"
    required
    minLength={adminStatus && !adminStatus.configuredByEnv && !adminStatus.claimed ? 8 : 1}
    value={adminPasscode}
    onChange={(e) => setAdminPasscode(e.target.value)}
    placeholder="Enter admin passcode"
    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
  />
              </div>

              <button
    type="submit"
    disabled={submitting}
    className="w-full py-3 rounded-xl bg-stone-900 text-white text-xs sm:text-sm font-semibold hover:bg-stone-800 disabled:opacity-50 transition"
  >
                {submitting ? "Verifying..." : adminStatus && !adminStatus.configuredByEnv && !adminStatus.claimed ? "Claim Admin Access & Enter Hub" : "Sign In as Moderator"}
              </button>
            </form>}
        </div>

        {
    /* Right Quick Swapper Demo Panel (Non-Admin Only) */
  }
        <div className="lg:col-span-5 bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-7 border border-stone-800 space-y-5">
          <div>
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Test Bilateral Swapping</span>
            </div>
            <h2 className="font-editorial text-xl font-bold text-white">
              Quick Demo Swapper Personas
            </h2>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Explore live wardrobe inventories, negotiate trades in chat, and confirm mutual swap agreements across sample community members.
            </p>
          </div>

          <div className="space-y-2.5">
            {demoSwappers.map((u) => <button
    key={u.id}
    type="button"
    disabled={submitting}
    onClick={() => handleDemoSignIn(u.id)}
    className="w-full text-left p-3.5 rounded-2xl bg-stone-800/80 hover:bg-stone-800 border border-stone-700/70 transition flex items-center gap-3 group"
  >
                <img
    src={u.avatar}
    alt={u.name}
    className="w-11 h-11 rounded-full object-cover ring-1 ring-stone-600 shrink-0"
  />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white group-hover:text-emerald-300 transition truncate">
                    {u.name}
                  </div>
                  <div className="text-[11px] text-stone-400 truncate">
                    {u.neighborhood}, {u.location} · {u.totalSwaps} swaps
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-emerald-400 shrink-0">
                  Sign In →
                </span>
              </button>)}
          </div>

          <div className="pt-4 border-t border-stone-800 text-[11px] text-stone-400 leading-relaxed">
            Demo sign-in only activates standard swapper accounts. Moderator privileges remain locked behind Admin Portal passcode authentication.
          </div>
        </div>
      </div>
    </div>;
};
export {
  LoginPage
};
