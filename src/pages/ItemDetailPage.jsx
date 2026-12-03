import { useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  MapPin,
  Heart,
  ShieldCheck,
  Clock,
  Leaf,
  Share2,
  Calculator,
  Trash2,
  Pencil
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { calculateEnvironmentalImpact } from "../utils/calculator";
const ItemDetailPage = () => {
  const {
    selectedItemId,
    items,
    users,
    currentUser,
    savedItemIds,
    toggleSaveItem,
    navigateToSwapRequest,
    navigateToEditItem,
    setCurrentPage,
    getItemDistance,
    deleteItem,
    updateItem
  } = useApp();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const item = items.find((i) => i.id === selectedItemId) || items[0];
  if (!item) {
    return <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-stone-500">Clothing item not found.</p>
        <button
      onClick={() => setCurrentPage("browse")}
      className="mt-4 px-4 py-2 bg-stone-900 text-white rounded-lg text-xs"
    >
          Back to Listings
        </button>
      </div>;
  }
  const owner = users.find((u) => u.id === item.userId) || users[0];
  const isMyItem = Boolean(currentUser && item.userId === currentUser.id);
  const isSaved = savedItemIds.includes(item.id);
  const distance = getItemDistance(item);
  const eco = calculateEnvironmentalImpact(1);
  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2e3);
  };
  const handleConfirmDelete = async () => {
    await deleteItem(item.id);
    setCurrentPage("browse");
  };
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <button
    onClick={() => setCurrentPage("browse")}
    className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950 transition"
  >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Browse Listings</span>
        </button>

        <div className="flex items-center gap-2">
          <button
    onClick={handleShare}
    className="flex items-center gap-1 px-3 py-1.5 text-xs text-stone-600 bg-white border border-stone-200 rounded-lg hover:bg-stone-50 shadow-xs"
  >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedLink ? "Link Copied!" : "Share"}</span>
          </button>
          <button
    onClick={() => void toggleSaveItem(item.id)}
    className={`flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg border transition shadow-xs ${isSaved ? "bg-red-50 text-red-600 border-red-200" : "bg-white text-stone-600 border-stone-200 hover:bg-stone-50"}`}
  >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? "fill-current" : ""}`} />
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {
    /* Left Column: Image Gallery */
  }
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-4/5 sm:aspect-square bg-stone-100 rounded-3xl overflow-hidden border border-stone-200 shadow-sm">
            <img
    src={item.images[activeImageIndex] || item.images[0]}
    alt={item.title}
    className="w-full h-full object-cover"
  />
            {item.status === "pending_swap" && <div className="absolute top-4 left-4 bg-amber-950/85 text-amber-200 px-3 py-1 rounded-md text-xs font-medium backdrop-blur-sm">
                Swap in Active Negotiation
              </div>}
            <div className="absolute bottom-4 left-4 bg-stone-900/80 backdrop-blur-sm text-white px-3 py-1 rounded-md text-xs font-semibold">
              ${item.estimatedValue} Barter Credit Value
            </div>
          </div>

          {item.images.length > 1 && <div className="flex items-center gap-3">
              {item.images.map((img, idx) => <button
    key={idx}
    onClick={() => setActiveImageIndex(idx)}
    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${activeImageIndex === idx ? "border-emerald-600 ring-2 ring-emerald-600/30" : "border-stone-200 opacity-70 hover:opacity-100"}`}
  >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>)}
            </div>}

          <div className="bg-emerald-950 text-emerald-100 rounded-2xl p-5 border border-emerald-900 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Leaf className="w-4 h-4" />
                Environmental Savings If Swapped
              </span>
              <span className="text-[11px] text-emerald-300/80">
                Ellen MacArthur Foundation Metrics
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-emerald-900/60 text-center">
              <div className="bg-emerald-900/40 p-2.5 rounded-xl border border-emerald-800/40">
                <div className="font-editorial text-lg font-bold text-white">{eco.co2Kg} kg</div>
                <div className="text-[10px] text-emerald-300">CO₂ Avoided</div>
              </div>
              <div className="bg-emerald-900/40 p-2.5 rounded-xl border border-emerald-800/40">
                <div className="font-editorial text-lg font-bold text-white">
                  {eco.waterLiters.toLocaleString()} L
                </div>
                <div className="text-[10px] text-emerald-300">Water Conserved</div>
              </div>
              <div className="bg-emerald-900/40 p-2.5 rounded-xl border border-emerald-800/40">
                <div className="font-editorial text-lg font-bold text-white">{eco.wasteKg} kg</div>
                <div className="text-[10px] text-emerald-300">Textile Diverted</div>
              </div>
            </div>
          </div>
        </div>

        {
    /* Right Column */
  }
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-stone-500 mb-1.5">
              <span className="font-semibold text-stone-800">{item.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{item.category}</span>
              <span aria-hidden="true">·</span>
              <span>{item.brandTier}</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900 leading-snug">
              {item.title}
            </h1>
          </div>

          <div className="p-4 rounded-2xl bg-stone-100 border border-stone-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-stone-600">Estimated Swap Value:</span>
              <span className="text-xl font-bold text-emerald-700">${item.estimatedValue}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-stone-500 pt-2 border-t border-stone-200">
              <span>Original Retail Reference:</span>
              <span>
                ${item.originalPrice} (~{Math.round(item.estimatedValue / item.originalPrice * 100)}%
                value retention)
              </span>
            </div>
            <div className="text-[11px] text-stone-400 italic">
              Estimated based on brand tier, {item.condition} condition, and fabric durability.
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-white rounded-xl border border-stone-200">
              <span className="text-stone-400 block text-[10px] uppercase font-bold">Size</span>
              <span className="font-semibold text-stone-800">{item.size}</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-stone-200">
              <span className="text-stone-400 block text-[10px] uppercase font-bold">
                Condition
              </span>
              <span className="font-semibold text-stone-800">{item.condition}</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-stone-200">
              <span className="text-stone-400 block text-[10px] uppercase font-bold">Material</span>
              <span className="font-semibold text-stone-800 line-clamp-1">{item.material}</span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-stone-200">
              <span className="text-stone-400 block text-[10px] uppercase font-bold">
                Exchange Method
              </span>
              <span className="font-semibold text-stone-800">{item.exchangePreference}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Description & Condition Notes
            </h3>
            <p className="text-xs text-stone-700 leading-relaxed whitespace-pre-line bg-white p-4 rounded-xl border border-stone-200">
              {item.description}
            </p>
          </div>

          {owner && <div className="p-4 bg-white rounded-2xl border border-stone-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
    src={owner.avatar}
    alt={owner.name}
    className="w-10 h-10 rounded-full object-cover ring-1 ring-stone-200"
  />
                  <div>
                    <div className="text-xs font-bold text-stone-900 flex items-center gap-1">
                      <span>{owner.name}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <div className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-stone-400" />
                      <span>
                        {item.location.neighborhood}, {item.location.city}
                      </span>
                      <span>·</span>
                      <span className="font-semibold text-stone-700">{distance} mi away</span>
                    </div>
                  </div>
                </div>

                <div className="text-right text-xs">
                  <div className="font-bold text-stone-800">{owner.rating} ★</div>
                  <div className="text-[10px] text-stone-500">{owner.totalSwaps} swaps</div>
                </div>
              </div>

              <p className="text-[11px] text-stone-600 italic bg-stone-50 p-2.5 rounded-lg border border-stone-100">
                "{owner.bio}"
              </p>

              <div className="flex items-center justify-between text-[11px] text-stone-500 pt-2 border-t border-stone-100">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-stone-400" />
                  <span>
                    Typical response: <strong>{owner.responseTime}</strong>
                  </span>
                </div>
                <span className="text-emerald-700 font-medium">
                  Member since {owner.memberSince}
                </span>
              </div>
            </div>}

          {
    /* Action CTA Box */
  }
          <div className="pt-2 space-y-3">
            {isMyItem ? <div className="p-4 bg-stone-100 rounded-2xl border border-stone-200 space-y-3">
                <p className="text-xs text-stone-700 font-medium">
                  This is your current clothing listing.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
    onClick={() => navigateToEditItem(item.id)}
    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-emerald-700 text-white rounded-lg hover:bg-emerald-600 transition"
  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit Listing</span>
                  </button>
                  <button
    onClick={() => {
      void updateItem(item.id, {
        status: item.status === "available" ? "pending_swap" : "available"
      });
    }}
    className="flex-1 py-2 px-3 text-xs font-semibold bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition"
  >
                    Toggle Status ({item.status})
                  </button>
                  <button
    onClick={() => setConfirmingDelete(true)}
    className="px-3 py-2 text-xs font-semibold bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
    title="Delete item"
  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {confirmingDelete && <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between gap-2 text-xs">
                    <span className="text-red-800 font-medium">Remove this garment permanently?</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
    onClick={() => setConfirmingDelete(false)}
    className="px-2.5 py-1 bg-white border border-stone-200 rounded text-stone-700"
  >
                        Cancel
                      </button>
                      <button
    onClick={() => void handleConfirmDelete()}
    className="px-2.5 py-1 bg-red-600 text-white rounded font-semibold hover:bg-red-700"
  >
                        Confirm Delete
                      </button>
                    </div>
                  </div>}
              </div> : <div className="space-y-2">
                <button
    onClick={() => navigateToSwapRequest(item.id)}
    className="w-full py-3.5 rounded-xl bg-emerald-700 text-white font-semibold text-xs sm:text-sm hover:bg-emerald-600 active:scale-98 transition flex items-center justify-center gap-2 shadow-sm"
  >
                  <ArrowLeftRight className="w-4 h-4" />
                  <span>Propose Clothing Swap</span>
                </button>

                <button
    onClick={() => setCurrentPage("calculator")}
    className="w-full py-2.5 rounded-xl bg-white text-stone-700 border border-stone-200 hover:bg-stone-50 font-medium text-xs transition flex items-center justify-center gap-1.5 shadow-xs"
  >
                  <Calculator className="w-3.5 h-3.5 text-stone-500" />
                  <span>Calculate Trade Balance in Swap Calculator</span>
                </button>
              </div>}
          </div>
        </div>
      </div>
    </div>;
};
export {
  ItemDetailPage
};
