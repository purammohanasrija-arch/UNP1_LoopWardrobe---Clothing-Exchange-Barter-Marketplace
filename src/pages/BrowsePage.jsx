import { useState, useMemo } from "react";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  ArrowLeftRight,
  Heart,
  RotateCcw,
  Map,
  Grid,
  Leaf,
  Image as ImageIcon,
  PlusCircle,
  Calculator
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { LocalHubsView } from "../components/LocalHubsView";
const COVER_IMAGES = [
  {
    id: "minimalist-closet",
    name: "Minimalist Closet",
    url: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1600&q=80",
    tagline: "Natural light & sustainable curated clothing"
  },
  {
    id: "organic-knitwear",
    name: "Organic Knitwear",
    url: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1600&q=80",
    tagline: "Earth-toned sustainable fibers & organic knits"
  },
  {
    id: "circular-boutique",
    name: "Circular Boutique",
    url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
    tagline: "Pre-loved garments ready for circular trade"
  },
  {
    id: "tailored-archive",
    name: "Tailored Archive",
    url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
    tagline: "Timeless outerwear & heritage tailoring"
  }
];
const CATEGORIES = [
  "Jackets & Coats",
  "Knitwear & Sweaters",
  "Dresses & Jumpsuits",
  "Denim & Pants",
  "Tops & Shirts",
  "Skirts & Shorts",
  "Suits & Tailoring",
  "Vintage & Archival"
];
const SIZES = [
  "all",
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "29 / 32",
  "30 / S",
  "31/32",
  "32/30",
  "38 (M)",
  "40 (M)",
  "FR 36 / US 4",
  "UK 8 / US 4",
  "UK 10 / US 6"
];
const CONDITIONS = ["all", "Brand New (Tags)", "Like New", "Gently Used", "Well-Loved Vintage"];
const BRAND_TIERS = ["all", "Fast Fashion", "Contemporary", "Sustainable/Heritage", "Luxury/Designer"];
const BrowsePage = () => {
  const {
    items,
    currentUser,
    savedItemIds,
    toggleSaveItem,
    navigateToItem,
    navigateToSwapRequest,
    requireLoginAndNavigate,
    getItemDistance,
    getUserItems,
    filters,
    setFilters,
    resetFilters,
    setCurrentPage
  } = useApp();
  const [activeCoverIndex, setActiveCoverIndex] = useState(0);
  const activeCover = COVER_IMAGES[activeCoverIndex];
  const [viewMode, setViewMode] = useState("grid");
  const [showFiltersDrawer, setShowFiltersDrawer] = useState(false);
  const myItems = currentUser ? getUserItems(currentUser.id).filter((i) => i.status === "available") : [];
  const availableLocations = useMemo(() => {
    const locs = /* @__PURE__ */ new Set();
    for (const item of items) {
      if (item.location?.neighborhood) {
        locs.add(item.location.neighborhood);
      }
    }
    return ["all", ...Array.from(locs).sort()];
  }, [items]);
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (item.status === "swapped") return false;
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesBrand = item.brand.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesLoc = item.location.neighborhood.toLowerCase().includes(query);
        const matchesTags = item.tags.some((t) => t.toLowerCase().includes(query));
        if (!matchesTitle && !matchesBrand && !matchesDesc && !matchesTags && !matchesLoc) {
          return false;
        }
      }
      if (filters.category !== "all" && item.category !== filters.category) {
        return false;
      }
      if (filters.location !== "all" && item.location.neighborhood.toLowerCase() !== filters.location.toLowerCase()) {
        return false;
      }
      if (filters.size !== "all" && item.size !== filters.size) {
        return false;
      }
      if (filters.condition !== "all" && item.condition !== filters.condition) {
        return false;
      }
      if (filters.brandTier !== "all" && item.brandTier !== filters.brandTier) {
        return false;
      }
      if (filters.exchangePreference !== "all") {
        if (filters.exchangePreference === "Local Meetup" && item.exchangePreference === "Courier Shipping") {
          return false;
        }
        if (filters.exchangePreference === "Courier Shipping" && item.exchangePreference === "Local Meetup") {
          return false;
        }
      }
      if (item.estimatedValue > filters.maxEstimatedValue) {
        return false;
      }
      const dist = getItemDistance(item);
      if (dist > filters.maxDistance) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (filters.sortBy === "distance") {
        return getItemDistance(a) - getItemDistance(b);
      }
      if (filters.sortBy === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (filters.sortBy === "value_asc") {
        return a.estimatedValue - b.estimatedValue;
      }
      if (filters.sortBy === "value_desc") {
        return b.estimatedValue - a.estimatedValue;
      }
      if (filters.sortBy === "popular") {
        return b.savedCount - a.savedCount;
      }
      return 0;
    });
  }, [items, filters, getItemDistance]);
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {
    /* Editorial Webpage Cover Hero Banner */
  }
      <div className="relative mb-10 rounded-3xl overflow-hidden shadow-xl border border-stone-800 bg-stone-950 min-h-[460px] sm:min-h-[500px] flex flex-col justify-between">
        <img
    key={activeCover.url}
    src={activeCover.url}
    alt={activeCover.name}
    className="absolute inset-0 w-full h-full object-cover object-center filter brightness-95 transition-opacity duration-700 ease-in-out"
  />

        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-900/85 to-stone-900/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-transparent to-stone-950/40" />

        {
    /* Top bar inside cover */
  }
        <div className="relative z-10 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 backdrop-blur-xs">
          <div className="flex items-center gap-2">
            <span className="text-emerald-300 text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              Circular Clothing Barter Network
            </span>
          </div>

          {
    /* Backdrop Lookbook Selector */
  }
          <div className="flex items-center gap-2 bg-stone-950/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-stone-700/60 text-xs text-stone-200 shadow-sm">
            <ImageIcon className="w-3.5 h-3.5 text-stone-400" />
            <select
    aria-label="Select hero lookbook backdrop"
    value={activeCoverIndex}
    onChange={(e) => setActiveCoverIndex(Number(e.target.value))}
    className="bg-transparent text-white text-xs font-medium focus:outline-none cursor-pointer pr-1"
  >
              {COVER_IMAGES.map((c, idx) => <option key={c.id} value={idx} className="bg-stone-900 text-stone-100">
                  {c.name}
                </option>)}
            </select>
          </div>
        </div>

        {
    /* Center Main Hero Typography & Call-to-Actions */
  }
        <div className="relative z-10 px-6 sm:px-8 py-6 max-w-2xl">
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4 leading-tight drop-shadow-sm">
            Exchange Pre-Loved Garments Directly. No Cash Required.
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl">
            A zero-currency wardrobe exchange. Trade timeless coats, denim, knitwear, and tailoring
            with local swappers. Algorithmic swap credit values ensure fair, balanced trades without
            price markups or reseller fees.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
    onClick={() => {
      if (requireLoginAndNavigate(
        { page: "add-item" },
        "Sign in to list a garment from your closet."
      )) {
        setCurrentPage("add-item");
      }
    }}
    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm active:scale-95 transition shadow-md"
  >
              <PlusCircle className="w-4 h-4" />
              <span>List Clothing to Swap</span>
            </button>

            <button
    onClick={() => setCurrentPage("calculator")}
    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900/80 hover:bg-stone-800 text-stone-100 border border-stone-700 font-medium text-xs sm:text-sm backdrop-blur-sm transition"
  >
              <Calculator className="w-4 h-4 text-emerald-400" />
              <span>Swap Value Calculator</span>
            </button>

            <button
    onClick={() => setViewMode(viewMode === "map" ? "grid" : "map")}
    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs backdrop-blur-sm border border-white/15 transition"
  >
              <Map className="w-3.5 h-3.5" />
              <span>{viewMode === "map" ? "Grid Gallery View" : "Local NYC Map & Hubs"}</span>
            </button>
          </div>
        </div>

        {
    /* Bottom Banner Row: Live metrics strip */
  }
        <div className="relative z-10 px-6 sm:px-8 py-4 bg-stone-950/80 backdrop-blur-md border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-300">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>
                <strong>{items.filter((i) => i.status === "available").length}</strong> Active Swap
                Garments
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-stone-400" />
              <span>
                Matching near{" "}
                <strong>{currentUser?.neighborhood || "Greenpoint"}</strong> (
                {currentUser?.location || "Brooklyn, NY"})
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                <strong>8.5 kg CO₂</strong> Diverted Per Trade
              </span>
            </div>
          </div>

          <div className="text-[11px] text-stone-400 italic">{activeCover.tagline}</div>
        </div>
      </div>

      {
    /* Search & Main Filter Toolbar */
  }
      <div className="space-y-4 mb-8">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {
    /* Search Bar */
  }
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
    type="text"
    placeholder="Search by brand, garment type, neighborhood, raw denim, vintage..."
    value={filters.search}
    onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
    className="w-full pl-10 pr-4 py-2.5 bg-white border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition shadow-xs"
  />
            {filters.search && <button
    onClick={() => setFilters((prev) => ({ ...prev, search: "" }))}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs"
  >
                Clear
              </button>}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {
    /* Explicit Neighborhood / Location Filter */
  }
            <div className="relative flex items-center">
              <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-3 pointer-events-none" />
              <select
    value={filters.location}
    onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))}
    aria-label="Filter by neighborhood"
    className="pl-8 pr-3 py-2.5 bg-white border border-stone-200 rounded-xl text-xs text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-xs"
  >
                {availableLocations.map((loc) => <option key={loc} value={loc}>
                    {loc === "all" ? "All Neighborhoods" : loc}
                  </option>)}
              </select>
            </div>

            {
    /* Sort Selector */
  }
            <select
    value={filters.sortBy}
    onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value }))}
    className="px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-xs text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-xs"
  >
              <option value="distance">Sort: Nearest Distance</option>
              <option value="newest">Sort: Newest Added</option>
              <option value="value_asc">Swap Value: Low to High</option>
              <option value="value_desc">Swap Value: High to Low</option>
              <option value="popular">Most Saved / Popular</option>
            </select>

            {
    /* Filter Toggle Button */
  }
            <button
    onClick={() => setShowFiltersDrawer(!showFiltersDrawer)}
    className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-medium transition shadow-xs ${showFiltersDrawer ? "bg-stone-900 text-white border-stone-900" : "bg-white hover:bg-stone-50 text-stone-700 border-stone-200"}`}
  >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {
    /* View Mode Toggle (Grid vs Map) */
  }
            <div className="flex items-center p-1 bg-stone-100 rounded-xl border border-stone-200">
              <button
    onClick={() => setViewMode("grid")}
    className={`p-1.5 rounded-lg text-xs font-medium transition ${viewMode === "grid" ? "bg-white text-stone-900 shadow-xs" : "text-stone-500 hover:text-stone-800"}`}
    title="Grid View"
  >
                <Grid className="w-4 h-4" />
              </button>
              <button
    onClick={() => setViewMode("map")}
    className={`p-1.5 rounded-lg text-xs font-medium transition ${viewMode === "map" ? "bg-white text-stone-900 shadow-xs" : "text-stone-500 hover:text-stone-800"}`}
    title="Local Hubs & Map View"
  >
                <Map className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {
    /* Category Horizontal Filter Bar */
  }
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
    onClick={() => setFilters((prev) => ({ ...prev, category: "all" }))}
    className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${filters.category === "all" ? "bg-stone-900 text-white shadow-xs" : "bg-white text-stone-600 hover:text-stone-900 hover:bg-stone-100 border border-stone-200"}`}
  >
            All Garments
          </button>
          {CATEGORIES.map((cat) => <button
    key={cat}
    onClick={() => setFilters((prev) => ({ ...prev, category: cat }))}
    className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${filters.category === cat ? "bg-stone-900 text-white shadow-xs" : "bg-white text-stone-600 hover:text-stone-900 hover:bg-stone-100 border border-stone-200"}`}
  >
              {cat}
            </button>)}
        </div>

        {
    /* Expandable Advanced Filter Drawer */
  }
        {showFiltersDrawer && <div className="p-5 bg-white border border-stone-200 rounded-2xl shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-800">
                Detailed Barter Filters
              </span>
              <button
    onClick={resetFilters}
    className="flex items-center gap-1 text-xs text-stone-500 hover:text-stone-900"
  >
                <RotateCcw className="w-3 h-3" />
                <span>Reset All Filters</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">Size</label>
                <select
    value={filters.size}
    onChange={(e) => setFilters((prev) => ({ ...prev, size: e.target.value }))}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-emerald-600"
  >
                  {SIZES.map((s) => <option key={s} value={s}>
                      {s === "all" ? "All Sizes" : `Size ${s}`}
                    </option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">Condition</label>
                <select
    value={filters.condition}
    onChange={(e) => setFilters((prev) => ({ ...prev, condition: e.target.value }))}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-emerald-600"
  >
                  {CONDITIONS.map((c) => <option key={c} value={c}>
                      {c === "all" ? "Any Condition" : c}
                    </option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  Brand Quality Tier
                </label>
                <select
    value={filters.brandTier}
    onChange={(e) => setFilters((prev) => ({ ...prev, brandTier: e.target.value }))}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-emerald-600"
  >
                  {BRAND_TIERS.map((b) => <option key={b} value={b}>
                      {b === "all" ? "All Brand Tiers" : b}
                    </option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  Exchange Method
                </label>
                <select
    value={filters.exchangePreference}
    onChange={(e) => setFilters((prev) => ({ ...prev, exchangePreference: e.target.value }))}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-emerald-600"
  >
                  <option value="all">Local Meetup or Courier</option>
                  <option value="Local Meetup">Local Meetup</option>
                  <option value="Courier Shipping">Courier Shipping</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-medium text-stone-700 mb-1.5">
                  <span>Max Radius</span>
                  <span className="font-bold text-emerald-700">{filters.maxDistance} miles</span>
                </div>
                <input
    type="range"
    min="2"
    max="50"
    step="2"
    value={filters.maxDistance}
    onChange={(e) => setFilters((prev) => ({ ...prev, maxDistance: Number(e.target.value) }))}
    className="w-full accent-emerald-600 cursor-pointer"
  />
                <div className="flex justify-between text-[10px] text-stone-400 mt-0.5">
                  <span>Walking (2 mi)</span>
                  <span>Metro (50 mi)</span>
                </div>
              </div>
            </div>
          </div>}
      </div>

      {
    /* Main View Area */
  }
      {viewMode === "map" ? <div className="space-y-8">
          <LocalHubsView onSelectItem={(item) => navigateToItem(item.id)} />
        </div> : <div>
          <div className="flex items-center justify-between mb-4 text-xs text-stone-500">
            <div>
              Showing <strong>{filteredItems.length}</strong> available barter listings
              {filters.category !== "all" && <span>
                  {" "}
                  in <strong>{filters.category}</strong>
                </span>}
              {filters.location !== "all" && <span>
                  {" "}
                  around <strong>{filters.location}</strong>
                </span>}
            </div>
            {filteredItems.length === 0 && <button onClick={resetFilters} className="text-emerald-700 font-medium underline">
                Clear filters
              </button>}
          </div>

          {filteredItems.length === 0 ? <div className="text-center py-16 px-4 bg-white rounded-2xl border border-stone-200 shadow-xs">
              <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mx-auto mb-3">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-lg font-semibold text-stone-900 mb-1">
                No clothing items found matching your filters
              </h3>
              <p className="text-xs text-stone-500 max-w-md mx-auto mb-5">
                Try widening your distance radius, clearing neighborhood filters, or browsing other
                categories.
              </p>
              <button
    onClick={resetFilters}
    className="px-4 py-2 bg-stone-900 text-white rounded-lg text-xs font-semibold hover:bg-stone-800 transition"
  >
                Reset Filters
              </button>
            </div> : <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredItems.map((item) => {
    const isSaved = savedItemIds.includes(item.id);
    const isMyOwnItem = Boolean(currentUser && item.userId === currentUser.id);
    const distance = getItemDistance(item);
    const matchingClosetItem = myItems.find(
      (mi) => Math.abs(mi.estimatedValue - item.estimatedValue) <= 20
    );
    return <div
      key={item.id}
      className="group bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col hover:border-stone-300 hover:shadow-md transition-all duration-200"
    >
                    <div
      onClick={() => navigateToItem(item.id)}
      className="relative aspect-4/5 bg-stone-100 cursor-pointer overflow-hidden"
    >
                      <img
      src={item.images[0]}
      alt={item.title}
      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
      loading="lazy"
    />

                      <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
                        <div className="bg-stone-900/85 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-xs font-semibold shadow-xs">
                          ${item.estimatedValue} Swap Value
                        </div>
                        <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        void toggleSaveItem(item.id);
      }}
      className={`pointer-events-auto p-1.5 rounded-md backdrop-blur-sm transition ${isSaved ? "bg-red-500 text-white" : "bg-white/80 text-stone-700 hover:bg-white"}`}
      title="Save to Wishlist"
    >
                          <Heart className="w-4 h-4 fill-current" />
                        </button>
                      </div>

                      {item.status === "pending_swap" && <div className="absolute bottom-3 left-3 bg-amber-950/80 text-amber-200 text-[10px] font-medium px-2 py-0.5 rounded">
                          Swap in Negotiation
                        </div>}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
                          <span className="font-medium text-stone-800">{item.brand}</span>
                          <span aria-hidden="true">·</span>
                          <span>Size {item.size}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.condition}</span>
                        </div>

                        <h3
      onClick={() => navigateToItem(item.id)}
      className="font-semibold text-sm text-stone-900 hover:text-emerald-700 cursor-pointer transition line-clamp-1 mb-1.5"
    >
                          {item.title}
                        </h3>

                        <div className="flex items-center gap-1 text-[11px] text-stone-400 mb-3">
                          <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                          <span>{item.location.neighborhood}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-stone-600 font-medium">{distance} mi away</span>
                        </div>

                        {!isMyOwnItem && matchingClosetItem && <div className="text-[11px] text-emerald-800 bg-emerald-50/80 border border-emerald-200/60 p-2 rounded-lg mb-3">
                            <span className="font-semibold">Fair trade match:</span> matches your{" "}
                            <span className="italic">
                              {matchingClosetItem.title.split(" ")[0]}{" "}
                              {matchingClosetItem.title.split(" ")[1]}
                            </span>{" "}
                            (${matchingClosetItem.estimatedValue})
                          </div>}
                      </div>

                      <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                        <button
      onClick={() => navigateToItem(item.id)}
      className="text-xs font-semibold text-stone-700 hover:text-stone-950 transition"
    >
                          Details
                        </button>

                        {isMyOwnItem ? <span className="text-[11px] font-medium text-stone-400">
                            Your Listing
                          </span> : <button
      onClick={() => navigateToSwapRequest(item.id)}
      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-700 text-white hover:bg-emerald-600 text-xs font-semibold active:scale-95 transition shadow-xs"
    >
                            <ArrowLeftRight className="w-3.5 h-3.5" />
                            <span>Propose Swap</span>
                          </button>}
                      </div>
                    </div>
                  </div>;
  })}
            </div>}
        </div>}

      {
    /* Sustainable Fashion Callout Block */
  }
      <div className="mt-16 bg-stone-100 rounded-3xl p-6 sm:p-8 border border-stone-200 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-xl">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Circular Economy Barter Rule
          </span>
          <h3 className="font-editorial text-xl font-bold text-stone-900 mt-1 mb-2">
            No Money Transfers Allowed — Only Direct Clothes Trading
          </h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            By swapping items of comparable value instead of buying new, every swap prevents an
            average of <strong>8.5 kg of greenhouse emissions</strong> and saves{" "}
            <strong>2,700 liters of freshwater</strong>. Have a piece in your closet you haven’t
            worn this season?
          </p>
        </div>
        <button
    onClick={() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }}
    className="shrink-0 px-5 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition"
  >
          Explore All Wardrobes ↑
        </button>
      </div>
    </div>;
};
export {
  BrowsePage
};
