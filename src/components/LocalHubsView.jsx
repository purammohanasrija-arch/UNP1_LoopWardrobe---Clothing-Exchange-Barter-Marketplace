import { useState } from "react";
import { MapPin, Navigation, Clock, Box, ArrowRight } from "lucide-react";
import { LOCAL_SWAP_HUBS } from "../data/seedData";
import { useApp } from "../context/AppContext";
const LocalHubsView = ({ onSelectItem }) => {
  const { currentUser, items, getItemDistance, navigateToItem } = useApp();
  const [selectedHub, setSelectedHub] = useState(LOCAL_SWAP_HUBS[0].name);
  const activeNeighborhood = currentUser?.neighborhood || "Greenpoint";
  const activeLocation = currentUser?.location || "Brooklyn, NY";
  const nearbyItems = items.filter((i) => i.status === "available" && i.userId !== currentUser?.id).sort((a, b) => getItemDistance(a) - getItemDistance(b));
  return <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
      <div className="p-5 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-700" />
            <h3 className="font-editorial text-lg font-semibold text-stone-900">
              NYC Sustainable Barter Map & Verified Swap Hubs
            </h3>
          </div>
          <p className="text-xs text-stone-500 mt-0.5">
            Reference anchor: <strong>{activeNeighborhood}, {activeLocation}</strong>. Showing verified drop-off hubs and clothes within walking/biking distance.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-600 bg-stone-50 px-3 py-1.5 rounded-lg border border-stone-200">
          <Navigation className="w-3.5 h-3.5 text-emerald-600" />
          <span>Active Hub Radius: <strong>15 miles</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
        {
    /* Left Map Simulation Graphic & Pinpoints */
  }
        <div className="lg:col-span-7 bg-stone-100 p-6 relative flex flex-col justify-between overflow-hidden border-b lg:border-b-0 lg:border-r border-stone-200">
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#78716c" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-stone-600 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-stone-200/80 shadow-xs">
            <span className="font-medium text-stone-800">NYC Circular Fashion Corridor</span>
            <span className="text-[11px] text-emerald-700 font-medium">4 Safe Exchange Hubs Active</span>
          </div>

          <div className="relative z-10 py-12 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              {LOCAL_SWAP_HUBS.map((hub, idx) => {
    const isSelected = selectedHub === hub.name;
    return <button
      key={hub.name}
      onClick={() => setSelectedHub(hub.name)}
      className={`text-left p-3.5 rounded-xl transition-all shadow-xs border ${isSelected ? "bg-emerald-900 text-white border-emerald-950 shadow-md ring-2 ring-emerald-600" : "bg-white hover:bg-stone-50 text-stone-800 border-stone-200 hover:border-stone-300"}`}
    >
                    <div className="flex items-start justify-between">
                      <span
      className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? "text-emerald-300" : "text-stone-400"}`}
    >
                        Hub #{idx + 1}
                      </span>
                      <MapPin
      className={`w-4 h-4 ${isSelected ? "text-emerald-300" : "text-emerald-600"}`}
    />
                    </div>
                    <h5 className="font-semibold text-xs mt-1.5 line-clamp-1">{hub.name}</h5>
                    <p
      className={`text-[11px] mt-0.5 line-clamp-1 ${isSelected ? "text-emerald-200" : "text-stone-500"}`}
    >
                      {hub.address}
                    </p>
                    <div
      className={`mt-2 text-[10px] flex items-center gap-1 ${isSelected ? "text-emerald-300" : "text-stone-400"}`}
    >
                      <Clock className="w-3 h-3" />
                      <span>{hub.hours}</span>
                    </div>
                  </button>;
  })}
            </div>
          </div>

          <div className="relative z-10 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-stone-200 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
              <Navigation className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <div className="font-semibold text-stone-900">
                Swapper Location Anchor: {activeNeighborhood}
              </div>
              <div className="text-[11px] text-stone-500">
                Pick up swaps locally to eliminate packaging waste and courier transit footprints.
              </div>
            </div>
          </div>
        </div>

        {
    /* Right Closest Available Clothes */
  }
        <div className="lg:col-span-5 p-5 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Nearest Clothes to You ({nearbyItems.length})
              </h4>
              <span className="text-[11px] text-stone-400">Sorted by distance</span>
            </div>

            <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
              {nearbyItems.slice(0, 5).map((item) => {
    const dist = getItemDistance(item);
    return <div
      key={item.id}
      onClick={() => {
        if (onSelectItem) onSelectItem(item);
        else navigateToItem(item.id);
      }}
      className="group cursor-pointer p-2.5 rounded-xl border border-stone-200 hover:border-emerald-600 hover:bg-stone-50/60 transition flex items-center gap-3"
    >
                    <img
      src={item.images[0]}
      alt={item.title}
      className="w-14 h-14 rounded-lg object-cover ring-1 ring-stone-200 shrink-0"
    />
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-semibold text-stone-900 group-hover:text-emerald-700 transition truncate">
                        {item.title}
                      </h5>
                      <div className="flex items-center gap-1.5 text-[11px] text-stone-500 mt-0.5">
                        <span>{item.brand}</span>
                        <span>·</span>
                        <span>Size {item.size}</span>
                        <span>·</span>
                        <span className="text-emerald-700 font-medium">
                          ${item.estimatedValue} value
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-stone-400 mt-1">
                        <MapPin className="w-3 h-3 text-stone-400" />
                        <span>{item.location.neighborhood}</span>
                        <span className="font-semibold text-stone-700 ml-1">({dist} mi away)</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-emerald-600 transition shrink-0" />
                  </div>;
  })}
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 mt-4 text-[11px] text-stone-500 flex items-center gap-2">
            <Box className="w-4 h-4 text-stone-400 shrink-0" />
            <span>
              Local meetups save an estimated <strong>1.8 kg packaging waste</strong> per swap!
            </span>
          </div>
        </div>
      </div>
    </div>;
};
export {
  LocalHubsView
};
