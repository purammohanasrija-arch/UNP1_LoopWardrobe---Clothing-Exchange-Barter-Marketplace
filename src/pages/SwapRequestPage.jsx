import { useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  Check,
  MapPin,
  Truck,
  AlertCircle,
  Plus,
  Layers,
  ShieldCheck
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { evaluateTradeFairness } from "../utils/calculator";
import { LOCAL_SWAP_HUBS } from "../data/seedData";
const SwapRequestPage = () => {
  const {
    selectedItemId,
    items,
    currentUser,
    getUserItems,
    createSwapRequest,
    setCurrentPage,
    navigateToChat
  } = useApp();
  const targetItem = items.find((i) => i.id === selectedItemId) || items[0];
  const myItems = currentUser ? getUserItems(currentUser.id).filter((i) => i.status === "available") : [];
  const [selectedOfferIds, setSelectedOfferIds] = useState(() => {
    if (myItems.length > 0 && targetItem) {
      const closest = [...myItems].sort(
        (a, b) => Math.abs(a.estimatedValue - targetItem.estimatedValue) - Math.abs(b.estimatedValue - targetItem.estimatedValue)
      )[0];
      return [closest.id];
    }
    return [];
  });
  const [exchangeMethod, setExchangeMethod] = useState(
    "Local Meetup"
  );
  const [selectedHub, setSelectedHub] = useState(LOCAL_SWAP_HUBS[0].name);
  const [customMeetup, setCustomMeetup] = useState("");
  const [message, setMessage] = useState(
    targetItem ? `Hi! I would love to swap for your ${targetItem.title}. Please check out my offered piece(s) and let me know if you would like to trade!` : ""
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  if (!currentUser) {
    return <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="font-editorial text-2xl font-bold text-stone-900">
          Sign In to Propose a Swap
        </h2>
        <p className="text-xs text-stone-500">
          Log in to select clothing items from your wardrobe and initiate a barter request.
        </p>
        <button
      onClick={() => setCurrentPage("login")}
      className="px-5 py-2.5 bg-emerald-700 text-white rounded-xl text-xs font-semibold hover:bg-emerald-600 transition"
    >
          Go to Sign In
        </button>
      </div>;
  }
  if (!targetItem) {
    return <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-xs text-stone-500">Target clothing item not found.</p>
        <button
      onClick={() => setCurrentPage("browse")}
      className="px-4 py-2 bg-stone-900 text-white rounded-lg text-xs"
    >
          Back to Browse
        </button>
      </div>;
  }
  const offeredItems = myItems.filter((i) => selectedOfferIds.includes(i.id));
  const totalOfferedValue = offeredItems.reduce((acc, curr) => acc + curr.estimatedValue, 0);
  const fairness = evaluateTradeFairness(totalOfferedValue, targetItem.estimatedValue);
  const toggleOfferItem = (id) => {
    setSubmitError(null);
    setSelectedOfferIds(
      (prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    if (selectedOfferIds.length === 0) {
      setSubmitError("Please select at least one available item from your wardrobe to offer.");
      return;
    }
    setIsSubmitting(true);
    try {
      const meetupLocation = exchangeMethod === "Local Meetup" ? customMeetup.trim() || selectedHub : void 0;
      const newSwap = await createSwapRequest({
        requestedItemId: targetItem.id,
        offeredItemIds: selectedOfferIds,
        exchangeMethod,
        meetupLocation,
        initialMessage: message.trim()
      });
      navigateToChat(newSwap.id);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Unable to send swap proposal.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
    onClick={() => setCurrentPage("item-detail")}
    className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950 transition mb-6"
  >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Item Details</span>
      </button>

      <div className="mb-8">
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          Propose a Clothing Swap
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Barter directly with other swappers. Select what you are offering, review value balance,
          and propose exchange logistics.
        </p>
      </div>

      {submitError && <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{submitError}</span>
        </div>}

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-2">
                Item You Want to Receive
              </div>
              <div className="flex gap-4">
                <img
    src={targetItem.images[0]}
    alt={targetItem.title}
    className="w-20 h-24 rounded-xl object-cover ring-1 ring-stone-200 shrink-0"
  />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-stone-500">
                    {targetItem.brand} · Size {targetItem.size}
                  </div>
                  <h3 className="font-semibold text-sm text-stone-900 mt-0.5 line-clamp-2">
                    {targetItem.title}
                  </h3>
                  <div className="mt-2 text-xs font-bold text-emerald-800">
                    ${targetItem.estimatedValue} Swap Value
                  </div>
                  <div className="text-[11px] text-stone-400 mt-0.5">
                    Location: {targetItem.location.neighborhood}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-100 text-[11px] text-stone-500 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Owner verified · {targetItem.condition} condition</span>
            </div>
          </div>

          <div className="bg-stone-900 text-stone-100 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-400 mb-2">
                <span className="font-bold uppercase tracking-wider text-[11px]">
                  Barter Equity Meter
                </span>
                <span className="text-emerald-400 font-semibold">
                  {fairness.fairnessIndex}% Fairness
                </span>
              </div>

              <div className="w-full h-2.5 bg-stone-800 rounded-full overflow-hidden mb-3">
                <div
    className={`h-full transition-all duration-300 ${fairness.status === "fair" ? "bg-emerald-500" : fairness.status === "requester_generous" ? "bg-blue-500" : "bg-amber-500"}`}
    style={{ width: `${Math.min(100, fairness.fairnessIndex)}%` }}
  />
              </div>

              <div className="flex items-center justify-between py-1 text-xs">
                <span className="text-stone-300">Target Item Value:</span>
                <span className="font-bold">${targetItem.estimatedValue}</span>
              </div>
              <div className="flex items-center justify-between py-1 text-xs">
                <span className="text-stone-300">Your Offered Value:</span>
                <span className="font-bold text-emerald-400">${totalOfferedValue}</span>
              </div>
              <div className="flex items-center justify-between py-1 text-xs border-t border-stone-800 mt-1">
                <span className="text-stone-400">Value Delta:</span>
                <span
    className={`font-bold ${fairness.differenceValue >= 0 ? "text-emerald-400" : "text-amber-400"}`}
  >
                  {fairness.differenceValue >= 0 ? `+$${fairness.differenceValue}` : `-$${Math.abs(fairness.differenceValue)}`}
                </span>
              </div>
            </div>

            <div className="mt-4 p-2.5 rounded-xl bg-stone-800/80 border border-stone-700/60 text-[11px] text-stone-300">
              <div className="font-semibold text-white mb-0.5">{fairness.statusLabel}</div>
              <p className="text-stone-400 leading-normal">{fairness.advice}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                1. Select Garment(s) From Your Wardrobe to Offer
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                You can offer a single item or bundle multiple pieces to balance higher-value
                pieces.
              </p>
            </div>
            <button
    type="button"
    onClick={() => setCurrentPage("add-item")}
    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
  >
              <Plus className="w-3.5 h-3.5" />
              <span>List Another Item</span>
            </button>
          </div>

          {myItems.length === 0 ? <div className="text-center py-8 bg-stone-50 rounded-xl border border-stone-200">
              <Layers className="w-8 h-8 text-stone-400 mx-auto mb-2" />
              <p className="text-xs text-stone-600 font-medium">
                You don't have any available clothes listed in your wardrobe right now.
              </p>
              <button
    type="button"
    onClick={() => setCurrentPage("add-item")}
    className="mt-3 px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold"
  >
                List a Garment First
              </button>
            </div> : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {myItems.map((item) => {
    const isSelected = selectedOfferIds.includes(item.id);
    return <div
      key={item.id}
      onClick={() => toggleOfferItem(item.id)}
      className={`cursor-pointer rounded-xl p-3 border transition-all flex items-center gap-3 relative ${isSelected ? "border-emerald-700 bg-emerald-50/50 ring-2 ring-emerald-600/20" : "border-stone-200 hover:border-stone-300 bg-white"}`}
    >
                    <img
      src={item.images[0]}
      alt={item.title}
      className="w-14 h-16 rounded-lg object-cover ring-1 ring-stone-200 shrink-0"
    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] text-stone-500 truncate">
                        {item.brand} · {item.size}
                      </div>
                      <div className="text-xs font-semibold text-stone-900 truncate mt-0.5">
                        {item.title}
                      </div>
                      <div className="text-xs font-bold text-emerald-800 mt-1">
                        ${item.estimatedValue} Swap Value
                      </div>
                    </div>

                    <div
      className={`w-5 h-5 rounded-full flex items-center justify-center border transition ${isSelected ? "bg-emerald-700 border-emerald-700 text-white" : "border-stone-300 bg-white text-transparent"}`}
    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  </div>;
  })}
            </div>}
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900">
            2. Choose Exchange Logistics
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
    type="button"
    onClick={() => setExchangeMethod("Local Meetup")}
    className={`p-4 rounded-xl text-left border transition ${exchangeMethod === "Local Meetup" ? "border-emerald-700 bg-emerald-50/40 ring-1 ring-emerald-700" : "border-stone-200 hover:border-stone-300"}`}
  >
              <div className="flex items-center gap-2 font-semibold text-xs text-stone-900">
                <MapPin className="w-4 h-4 text-emerald-700" />
                <span>Local In-Person Meetup (Recommended)</span>
              </div>
              <p className="text-[11px] text-stone-500 mt-1">
                Meet at a designated NYC safe drop-hub, park, or café. Zero shipping emissions and
                instant garment inspection!
              </p>
            </button>

            <button
    type="button"
    onClick={() => setExchangeMethod("Courier Shipping")}
    className={`p-4 rounded-xl text-left border transition ${exchangeMethod === "Courier Shipping" ? "border-emerald-700 bg-emerald-50/40 ring-1 ring-emerald-700" : "border-stone-200 hover:border-stone-300"}`}
  >
              <div className="flex items-center gap-2 font-semibold text-xs text-stone-900">
                <Truck className="w-4 h-4 text-emerald-700" />
                <span>Courier / Remote Shipping</span>
              </div>
              <p className="text-[11px] text-stone-500 mt-1">
                Both swappers ship via USPS or local eco-bike courier with tracked package dispatch
                reference.
              </p>
            </button>
          </div>

          {exchangeMethod === "Local Meetup" && <div className="pt-2 space-y-3">
              <label className="block text-xs font-semibold text-stone-700">
                Select Verified Swap Hub or Custom Location:
              </label>
              <select
    value={selectedHub}
    onChange={(e) => setSelectedHub(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-800"
  >
                {LOCAL_SWAP_HUBS.map((hub) => <option key={hub.name} value={hub.name}>
                    {hub.name} ({hub.address})
                  </option>)}
              </select>
              <input
    type="text"
    placeholder="Or specify another meetup spot (e.g., Union Square Greenmarket, local coffee shop)..."
    value={customMeetup}
    onChange={(e) => setCustomMeetup(e.target.value)}
    className="w-full p-2.5 bg-white border border-stone-200 rounded-lg text-xs text-stone-800 placeholder:text-stone-400"
  />
            </div>}
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900">
            3. Barter Pitch & Message to Owner
          </h2>
          <textarea
    rows={3}
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700"
    placeholder="Introduce yourself, mention condition details, or suggest convenient meeting times..."
  />
          <div className="flex flex-wrap gap-2 text-[11px]">
            <button
    type="button"
    onClick={() => setMessage(
      `Hi! Loving your ${targetItem.title}. My offered piece matches your value within $5 and is in spotless condition. Let's swap!`
    )}
    className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 rounded-md text-stone-600 transition"
  >
              Preset: Balanced value pitch
            </button>
            <button
    type="button"
    onClick={() => setMessage(
      `Hello! I'm bundling multiple items to make this an extra generous trade for your ${targetItem.title}. Let me know if you want photos of measurements!`
    )}
    className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 rounded-md text-stone-600 transition"
  >
              Preset: Generous bundle pitch
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4">
          <button
    type="button"
    onClick={() => setCurrentPage("item-detail")}
    className="px-5 py-2.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50"
  >
            Cancel
          </button>
          <button
    type="submit"
    disabled={isSubmitting || selectedOfferIds.length === 0}
    className="px-6 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-600 disabled:opacity-50 transition flex items-center gap-2 shadow-sm"
  >
            <ArrowLeftRight className="w-4 h-4" />
            <span>{isSubmitting ? "Sending Proposal..." : "Send Swap Proposal"}</span>
          </button>
        </div>
      </form>
    </div>;
};
export {
  SwapRequestPage
};
