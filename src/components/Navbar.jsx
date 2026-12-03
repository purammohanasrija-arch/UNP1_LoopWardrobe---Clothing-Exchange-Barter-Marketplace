import { useState } from "react";
import {
  ArrowLeftRight,
  PlusCircle,
  ShieldCheck,
  BookOpen,
  Calculator,
  MapPin,
  Layers,
  ChevronDown,
  MessageSquare,
  CheckCircle2,
  TreeDeciduous,
  LogIn,
  LogOut
} from "lucide-react";
import { useApp } from "../context/AppContext";
const Navbar = () => {
  const {
    currentUser,
    users,
    signInDemoSwapper,
    logout,
    currentPage,
    setCurrentPage,
    requireLoginAndNavigate,
    getUserSwaps,
    disputes
  } = useApp();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const userSwaps = currentUser ? getUserSwaps(currentUser.id) : { inbound: [], outbound: [], completed: [] };
  const pendingInboundCount = userSwaps.inbound.filter(
    (s) => s.status === "pending" || s.status === "negotiating"
  ).length;
  const openDisputesCount = disputes.filter(
    (d) => d.status === "open" || d.status === "investigating"
  ).length;
  const demoSwappers = users.filter((u) => !u.isAdmin && u.status !== "suspended");
  return <header className="sticky top-0 z-40 bg-stone-900 text-stone-100 border-b border-stone-800 shadow-sm">
      {
    /* Top micro banner on sustainability impact */
  }
      <div className="bg-emerald-950/80 text-emerald-200 border-b border-emerald-900/50 px-4 py-1.5 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TreeDeciduous className="w-3.5 h-3.5 text-emerald-400" />
            <span>Circular Wardrobe Network: Zero-cash clothes exchange active in NYC metro</span>
          </div>
          {currentUser ? <div className="hidden sm:flex items-center gap-4 text-emerald-300/80">
              <span>
                Your Impact: <strong>{currentUser.ecoImpact.co2SavedKg} kg CO₂</strong> saved
              </span>
              <span>·</span>
              <span>
                <strong>{currentUser.ecoImpact.waterSavedLiters.toLocaleString()} L</strong> water conserved
              </span>
            </div> : <div className="hidden sm:flex items-center gap-2 text-emerald-300/80">
              <span>Direct garment barter across Brooklyn, Manhattan & Queens</span>
            </div>}
        </div>
      </div>

      {
    /* Main navigation bar */
  }
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {
    /* Logo and Brand */
  }
          <div className="flex items-center gap-6">
            <button
    onClick={() => setCurrentPage("browse")}
    className="flex items-center gap-2.5 text-left group focus:outline-none"
  >
              <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-inner group-hover:bg-emerald-500 transition-colors">
                <ArrowLeftRight className="w-5 h-5" />
              </div>
              <div>
                <span className="font-editorial text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  LoopWardrobe
                </span>
                <span className="block text-[10px] uppercase tracking-wider text-stone-400 -mt-0.5">
                  Clothing Barter Exchange
                </span>
              </div>
            </button>

            {
    /* Desktop Navigation Links */
  }
            <nav className="hidden md:flex items-center gap-1 pl-4 border-l border-stone-800">
              <button
    onClick={() => setCurrentPage("browse")}
    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${currentPage === "browse" || currentPage === "item-detail" ? "text-white bg-stone-800" : "text-stone-300 hover:text-white hover:bg-stone-800/60"}`}
  >
                Browse Clothes
              </button>

              <button
    onClick={() => setCurrentPage("calculator")}
    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${currentPage === "calculator" ? "text-white bg-stone-800" : "text-stone-300 hover:text-white hover:bg-stone-800/60"}`}
  >
                <Calculator className="w-3.5 h-3.5 text-emerald-400" />
                <span>Value Calculator</span>
              </button>

              <button
    onClick={() => {
      if (requireLoginAndNavigate(
        { page: "dashboard" },
        "Sign in to manage your wardrobe listings, swaps, and profile."
      )) {
        setCurrentPage("dashboard");
      }
    }}
    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors relative ${currentPage === "dashboard" ? "text-white bg-stone-800" : "text-stone-300 hover:text-white hover:bg-stone-800/60"}`}
  >
                <Layers className="w-3.5 h-3.5" />
                <span>My Wardrobe</span>
                {pendingInboundCount > 0 && <span className="text-[10px] bg-emerald-600 text-white px-1.5 rounded font-bold">
                    {pendingInboundCount}
                  </span>}
              </button>

              <button
    onClick={() => {
      if (requireLoginAndNavigate(
        { page: "chat" },
        "Sign in to view and negotiate your swap threads."
      )) {
        setCurrentPage("chat");
      }
    }}
    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors relative ${currentPage === "chat" ? "text-white bg-stone-800" : "text-stone-300 hover:text-white hover:bg-stone-800/60"}`}
  >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Negotiations</span>
              </button>

              <button
    onClick={() => setCurrentPage("admin")}
    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${currentPage === "admin" ? "text-white bg-stone-800" : "text-stone-300 hover:text-white hover:bg-stone-800/60"}`}
  >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Admin Hub</span>
                {currentUser?.isAdmin && openDisputesCount > 0 && <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded border border-amber-500/30">
                    {openDisputesCount}
                  </span>}
              </button>

              <button
    onClick={() => setCurrentPage("prd")}
    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${currentPage === "prd" ? "text-white bg-stone-800" : "text-stone-300 hover:text-white hover:bg-stone-800/60"}`}
  >
                <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                <span>PRD & Specs</span>
              </button>
            </nav>
          </div>

          {
    /* Right Action buttons: List Item + Account */
  }
          <div className="flex items-center gap-3">
            <button
    onClick={() => {
      if (requireLoginAndNavigate(
        { page: "add-item" },
        "Sign in to list a garment from your closet for barter."
      )) {
        setCurrentPage("add-item");
      }
    }}
    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-emerald-600 text-white hover:bg-emerald-500 active:scale-95 transition shadow-sm"
  >
              <PlusCircle className="w-4 h-4" />
              <span>List Clothing</span>
            </button>

            {!currentUser ? <button
    onClick={() => setCurrentPage("login")}
    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition ${currentPage === "login" ? "bg-white text-stone-900 border-white" : "border-stone-700 bg-stone-800 text-white hover:bg-stone-700"}`}
  >
                <LogIn className="w-4 h-4 text-emerald-400" />
                <span>Sign In / Register</span>
              </button> : <div className="relative">
                <button
    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-stone-700 bg-stone-800/80 hover:bg-stone-800 text-left transition"
  >
                  <img
    src={currentUser.avatar}
    alt={currentUser.name}
    className="w-7 h-7 rounded-full object-cover ring-1 ring-stone-600"
  />
                  <div className="hidden sm:block text-left pr-1">
                    <div className="text-xs font-medium text-white flex items-center gap-1">
                      <span>{currentUser.name}</span>
                      {currentUser.isAdmin && <span className="text-[10px] bg-amber-900/60 text-amber-300 px-1 rounded">
                          Admin
                        </span>}
                    </div>
                    <div className="text-[10px] text-stone-400 flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5" />
                      <span>{currentUser.neighborhood}</span>
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </button>

                {userDropdownOpen && <>
                    <div
    className="fixed inset-0 z-40"
    onClick={() => setUserDropdownOpen(false)}
  />
                    <div className="absolute right-0 mt-2 w-72 rounded-xl bg-stone-800 border border-stone-700 shadow-xl py-2 z-50 text-stone-200">
                      <div className="px-3.5 py-2.5 border-b border-stone-700/80 flex items-center gap-2.5">
                        <img
    src={currentUser.avatar}
    alt={currentUser.name}
    className="w-9 h-9 rounded-full object-cover ring-1 ring-emerald-500/60 shrink-0"
  />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-white truncate">
                            {currentUser.name}
                          </div>
                          <div className="text-[11px] text-emerald-400 truncate">
                            {currentUser.email || currentUser.username}
                          </div>
                        </div>
                      </div>
                      <div className="px-3.5 py-1.5 border-b border-stone-700/60 text-[10px] uppercase tracking-wider font-medium text-stone-400">
                        Quick Switch Demo Swapper:
                      </div>
                      <div className="max-h-56 overflow-y-auto py-1">
                        {demoSwappers.slice(0, 4).map((u) => {
    const isCurrent = u.id === currentUser.id;
    return <button
      key={u.id}
      onClick={() => {
        void signInDemoSwapper(u.id);
        setUserDropdownOpen(false);
      }}
      className={`w-full text-left px-3.5 py-2.5 flex items-center gap-3 transition ${isCurrent ? "bg-stone-700/80 text-white" : "hover:bg-stone-700/40 text-stone-300"}`}
    >
                              <img
      src={u.avatar}
      alt={u.name}
      className="w-8 h-8 rounded-full object-cover"
    />
                              <div className="flex-1 min-w-0">
                                <div className="text-xs font-medium text-white flex items-center justify-between">
                                  <span className="truncate">{u.name}</span>
                                  {isCurrent && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                                </div>
                                <div className="text-[11px] text-stone-400 truncate">
                                  {u.neighborhood} · {u.totalSwaps} swaps
                                </div>
                              </div>
                            </button>;
  })}
                      </div>
                      <div className="p-2 border-t border-stone-700/80 mt-1 space-y-1">
                        <button
    onClick={() => {
      setUserDropdownOpen(false);
      setCurrentPage("dashboard");
    }}
    className="w-full text-center py-1.5 text-xs text-stone-200 hover:text-white font-medium rounded hover:bg-stone-700/50"
  >
                          View Profile & Wardrobe →
                        </button>
                        <button
    onClick={() => {
      setUserDropdownOpen(false);
      void logout();
    }}
    className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs text-red-300 hover:text-red-200 font-medium rounded hover:bg-stone-700/50"
  >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  </>}
              </div>}
          </div>
        </div>
      </div>

      {
    /* Mobile nav bar row */
  }
      <div className="md:hidden flex items-center justify-around border-t border-stone-800 bg-stone-900 px-2 py-2 text-xs">
        <button
    onClick={() => setCurrentPage("browse")}
    className={`px-2 py-1 rounded ${currentPage === "browse" ? "text-emerald-400 font-semibold" : "text-stone-400"}`}
  >
          Browse
        </button>
        <button
    onClick={() => setCurrentPage("calculator")}
    className={`px-2 py-1 rounded ${currentPage === "calculator" ? "text-emerald-400 font-semibold" : "text-stone-400"}`}
  >
          Calculator
        </button>
        <button
    onClick={() => {
      if (requireLoginAndNavigate({ page: "dashboard" })) setCurrentPage("dashboard");
    }}
    className={`px-2 py-1 rounded ${currentPage === "dashboard" ? "text-emerald-400 font-semibold" : "text-stone-400"}`}
  >
          Wardrobe
        </button>
        <button
    onClick={() => {
      if (requireLoginAndNavigate({ page: "chat" })) setCurrentPage("chat");
    }}
    className={`px-2 py-1 rounded ${currentPage === "chat" ? "text-emerald-400 font-semibold" : "text-stone-400"}`}
  >
          Chat
        </button>
        <button
    onClick={() => setCurrentPage("admin")}
    className={`px-2 py-1 rounded ${currentPage === "admin" ? "text-emerald-400 font-semibold" : "text-stone-400"}`}
  >
          Admin
        </button>
        <button
    onClick={() => setCurrentPage("prd")}
    className={`px-2 py-1 rounded ${currentPage === "prd" ? "text-emerald-400 font-semibold" : "text-stone-400"}`}
  >
          PRD
        </button>
      </div>
    </header>;
};
export {
  Navbar
};
