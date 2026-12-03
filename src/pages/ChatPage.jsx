import { useState, useEffect, useRef } from "react";
import {
  Send,
  ArrowLeftRight,
  MapPin,
  CheckCircle2,
  Truck,
  AlertTriangle,
  Pencil,
  Check,
  XCircle
} from "lucide-react";
import { useApp } from "../context/AppContext";
const ChatPage = () => {
  const {
    currentUser,
    users,
    items,
    swaps,
    messages,
    selectedSwapId,
    navigateToChat,
    sendMessage,
    confirmAgreement,
    updateSwapStatus,
    updateSwapOffer,
    bookCourier,
    createDispute,
    getUserItems,
    setCurrentPage,
    navigateToItem
  } = useApp();
  const [inputText, setInputText] = useState("");
  const [showCourierModal, setShowCourierModal] = useState(false);
  const [courierProvider, setCourierProvider] = useState("USPS Eco-Ground");
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [disputeReason, setDisputeReason] = useState("Condition Mismatched");
  const [disputeDescription, setDisputeDescription] = useState("");
  const [showReviseOfferModal, setShowReviseOfferModal] = useState(false);
  const [revisedOfferIds, setRevisedOfferIds] = useState([]);
  const [actionError, setActionError] = useState(null);
  const messagesEndRef = useRef(null);
  const userSwaps = currentUser ? swaps.filter((s) => s.requesterId === currentUser.id || s.receiverId === currentUser.id) : [];
  const activeSwap = userSwaps.find((s) => s.id === selectedSwapId) || userSwaps[0];
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, selectedSwapId]);
  if (!currentUser) {
    return <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="font-editorial text-2xl font-bold text-stone-900">
          Sign In to Open Swap Negotiations
        </h2>
        <p className="text-xs text-stone-500">
          Message fellow swappers, revise offered garments, confirm mutual barter agreements, and
          book courier tracking.
        </p>
        <button
      onClick={() => setCurrentPage("login")}
      className="px-5 py-2.5 bg-emerald-700 text-white rounded-xl text-xs font-semibold hover:bg-emerald-600 transition"
    >
          Go to Sign In
        </button>
      </div>;
  }
  if (!activeSwap) {
    return <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mx-auto mb-4">
          <ArrowLeftRight className="w-8 h-8" />
        </div>
        <h2 className="font-editorial text-xl font-bold text-stone-900 mb-2">
          No Swap Negotiations Yet
        </h2>
        <p className="text-xs text-stone-500 max-w-sm mx-auto mb-6">
          When you propose a swap or someone offers to trade with your wardrobe, your negotiation
          threads and agreement confirmations will appear here.
        </p>
        <button
      onClick={() => setCurrentPage("browse")}
      className="px-5 py-2.5 bg-emerald-700 text-white rounded-xl text-xs font-semibold hover:bg-emerald-600 transition"
    >
          Browse Clothes to Start a Swap
        </button>
      </div>;
  }
  const requestedItem = items.find((i) => i.id === activeSwap.requestedItemId);
  const offeredItemsList = items.filter((i) => activeSwap.offeredItemIds.includes(i.id));
  const offeredTotalValue = offeredItemsList.reduce((sum, i) => sum + i.estimatedValue, 0);
  const isRequester = activeSwap.requesterId === currentUser.id;
  const partnerId = isRequester ? activeSwap.receiverId : activeSwap.requesterId;
  const partner = users.find((u) => u.id === partnerId) || users[0];
  const currentSwapMessages = messages.filter((m) => m.swapRequestId === activeSwap.id);
  const hasMyConfirmed = isRequester ? activeSwap.agreementConfirmedByRequester : activeSwap.agreementConfirmedByReceiver;
  const canNegotiate = activeSwap.status === "pending" || activeSwap.status === "negotiating";
  const eligibleMyItems = getUserItems(currentUser.id).filter(
    (i) => i.status === "available" || activeSwap.offeredItemIds.includes(i.id)
  );
  const openReviseOffer = () => {
    setActionError(null);
    setRevisedOfferIds(activeSwap.offeredItemIds);
    setShowReviseOfferModal(true);
  };
  const handleSaveRevisedOffer = async (e) => {
    e.preventDefault();
    setActionError(null);
    if (revisedOfferIds.length === 0) {
      setActionError("Select at least one garment to offer in exchange.");
      return;
    }
    try {
      await updateSwapOffer(activeSwap.id, revisedOfferIds);
      setShowReviseOfferModal(false);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Unable to revise offer.");
    }
  };
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const text = inputText.trim();
    setInputText("");
    await sendMessage(activeSwap.id, text);
  };
  const handleBookCourier = async (e) => {
    e.preventDefault();
    const trackingCode = `LP-${Math.floor(1e5 + Math.random() * 9e5)}`;
    await bookCourier(activeSwap.id, trackingCode, courierProvider);
    setShowCourierModal(false);
  };
  const handleSubmitDispute = async (e) => {
    e.preventDefault();
    if (!disputeDescription.trim()) return;
    await createDispute({
      swapRequestId: activeSwap.id,
      reportedUserId: partner.id,
      reason: disputeReason,
      description: disputeDescription
    });
    await sendMessage(
      activeSwap.id,
      `A dispute regarding ${disputeReason} was escalated to Admin Hub for mediation.`,
      "system"
    );
    setShowDisputeModal(false);
    setDisputeDescription("");
  };
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs min-h-[720px]">
        {
    /* Left Column: All Swap Threads */
  }
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-stone-200 flex flex-col bg-stone-50/50">
          <div className="p-4 border-b border-stone-200 bg-white">
            <h2 className="font-editorial text-lg font-bold text-stone-900">
              Active Negotiations ({userSwaps.length})
            </h2>
            <p className="text-[11px] text-stone-500">
              Barter discussions and agreement confirmations
            </p>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-stone-100 p-2 space-y-1">
            {userSwaps.map((swap) => {
    const isSelected = swap.id === activeSwap.id;
    const isReq = swap.requesterId === currentUser.id;
    const pId = isReq ? swap.receiverId : swap.requesterId;
    const otherUser = users.find((u) => u.id === pId) || users[0];
    const target = items.find((i) => i.id === swap.requestedItemId);
    const lastMsg = [...messages].reverse().find((m) => m.swapRequestId === swap.id);
    return <div
      key={swap.id}
      onClick={() => navigateToChat(swap.id)}
      className={`p-3 rounded-xl cursor-pointer transition flex items-start gap-3 ${isSelected ? "bg-emerald-50/70 ring-1 ring-emerald-700/25 shadow-xs" : "hover:bg-stone-100/80"}`}
    >
                  {otherUser && <img
      src={otherUser.avatar}
      alt={otherUser.name}
      className="w-10 h-10 rounded-full object-cover ring-1 ring-stone-200 shrink-0"
    />}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-stone-900 truncate">
                        {otherUser?.name || "Swapper"}
                      </span>
                      <span className="text-[10px] text-stone-400">
                        {new Date(swap.updatedAt).toLocaleDateString([], {
      month: "short",
      day: "numeric"
    })}
                      </span>
                    </div>

                    <div className="text-[11px] text-stone-600 truncate mt-0.5 font-medium">
                      {isReq ? "Requested: " : "Offered for: "} {target?.title || "Garment"}
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[11px] text-stone-400 truncate max-w-[130px]">
                        {lastMsg ? lastMsg.text : swap.initialMessage}
                      </span>
                      <span
      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${swap.status === "accepted" ? "bg-emerald-100 text-emerald-800" : swap.status === "in_transit" ? "bg-blue-100 text-blue-800" : swap.status === "completed" ? "bg-stone-200 text-stone-700" : swap.status === "declined" || swap.status === "cancelled" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-800"}`}
    >
                        {swap.status.replace("_", " ")}
                      </span>
                    </div>
                  </div>
                </div>;
  })}
          </div>
        </div>

        {
    /* Right Column: Active Thread Discussion & Negotiation Controls */
  }
        <div className="lg:col-span-8 flex flex-col justify-between bg-white">
          <div className="p-4 sm:p-5 border-b border-stone-200 bg-stone-50/40">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {partner && <div className="flex items-center gap-3">
                  <img
    src={partner.avatar}
    alt={partner.name}
    className="w-10 h-10 rounded-full object-cover ring-1 ring-stone-200"
  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm text-stone-900">{partner.name}</h3>
                      <span className="text-[11px] text-stone-500 font-medium">
                        ({partner.rating} ★ · {partner.totalSwaps} swaps)
                      </span>
                    </div>
                    <div className="text-[11px] text-stone-500 flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3 h-3 text-stone-400" />
                      <span>
                        {partner.neighborhood}, {partner.location}
                      </span>
                      <span>·</span>
                      <span>Prefers: {activeSwap.exchangeMethod}</span>
                    </div>
                  </div>
                </div>}

              <div className="flex items-center gap-2">
                <span
    className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${activeSwap.status === "accepted" ? "bg-emerald-100 text-emerald-800" : activeSwap.status === "in_transit" ? "bg-blue-100 text-blue-800" : activeSwap.status === "completed" ? "bg-stone-200 text-stone-700" : activeSwap.status === "declined" || activeSwap.status === "cancelled" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-800"}`}
  >
                  Status: {activeSwap.status.toUpperCase()}
                </span>

                <button
    onClick={() => setShowDisputeModal(true)}
    className="p-1.5 text-stone-400 hover:text-red-600 rounded-lg border border-stone-200 hover:bg-stone-50 transition"
    title="Report Issue / Condition Discrepancy"
  >
                  <AlertTriangle className="w-4 h-4" />
                </button>
              </div>
            </div>

            {
    /* Exchange Item Pairs Preview Card */
  }
            <div className="mt-3.5 p-3 rounded-xl bg-white border border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {requestedItem && <div
    onClick={() => navigateToItem(requestedItem.id)}
    className="flex items-center gap-2 cursor-pointer group"
  >
                    <img
    src={requestedItem.images[0]}
    alt={requestedItem.title}
    className="w-10 h-12 rounded-lg object-cover ring-1 ring-stone-200"
  />
                    <div className="text-left">
                      <span className="text-[10px] text-stone-400 block uppercase font-bold">
                        {isRequester ? "Receiving" : "Sending"}
                      </span>
                      <span className="text-xs font-semibold text-stone-800 group-hover:text-emerald-700 transition line-clamp-1 max-w-[140px]">
                        {requestedItem.title}
                      </span>
                      <span className="text-[11px] text-emerald-800 font-bold">
                        ${requestedItem.estimatedValue}
                      </span>
                    </div>
                  </div>}

                <ArrowLeftRight className="w-4 h-4 text-stone-300" />

                {offeredItemsList.length > 0 && <div
    onClick={() => navigateToItem(offeredItemsList[0].id)}
    className="flex items-center gap-2 cursor-pointer group"
  >
                    <img
    src={offeredItemsList[0].images[0]}
    alt={offeredItemsList[0].title}
    className="w-10 h-12 rounded-lg object-cover ring-1 ring-stone-200"
  />
                    <div className="text-left">
                      <span className="text-[10px] text-stone-400 block uppercase font-bold">
                        {isRequester ? "Offering" : "Receiving"} ({offeredItemsList.length})
                      </span>
                      <span className="text-xs font-semibold text-stone-800 group-hover:text-emerald-700 transition line-clamp-1 max-w-[170px]">
                        {offeredItemsList.map((i) => i.title).join(" + ")}
                      </span>
                      <span className="text-[11px] text-emerald-800 font-bold">
                        ${offeredTotalValue}
                      </span>
                    </div>
                  </div>}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {isRequester && canNegotiate && <button
    onClick={openReviseOffer}
    className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 rounded-lg text-xs font-semibold transition"
  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Counter-Offer Items</span>
                  </button>}

                {activeSwap.status === "in_transit" && <button
    onClick={() => void updateSwapStatus(activeSwap.id, "completed")}
    className="px-3 py-1.5 bg-emerald-800 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition"
  >
                    Confirm Delivery & Complete Swap
                  </button>}

                {activeSwap.status === "accepted" && <>
                    <button
    onClick={() => setShowCourierModal(true)}
    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-700 text-white rounded-lg text-xs font-semibold hover:bg-blue-600 transition"
  >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Dispatch Courier</span>
                    </button>
                    {activeSwap.exchangeMethod === "Local Meetup" && <button
    onClick={() => void updateSwapStatus(activeSwap.id, "completed")}
    className="px-3 py-1.5 bg-emerald-800 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition"
  >
                        Mark Meetup Completed
                      </button>}
                  </>}

                {canNegotiate && <>
                    <button
    onClick={() => void confirmAgreement(activeSwap.id)}
    disabled={hasMyConfirmed}
    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${hasMyConfirmed ? "bg-stone-100 text-stone-500 border border-stone-200" : "bg-emerald-700 text-white hover:bg-emerald-600"}`}
  >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {hasMyConfirmed ? "Terms Confirmed By You" : "Confirm Swap Agreement"}
                      </span>
                    </button>
                    <button
    onClick={() => void updateSwapStatus(
      activeSwap.id,
      isRequester ? "cancelled" : "declined"
    )}
    className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-stone-200 text-stone-600 hover:bg-stone-100 rounded-lg text-xs font-semibold transition"
  >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>{isRequester ? "Cancel" : "Decline"}</span>
                    </button>
                  </>}
              </div>
            </div>

            {activeSwap.exchangeMethod === "Local Meetup" && activeSwap.meetupLocation && <div className="mt-2.5 text-[11px] text-stone-600 bg-stone-100/80 px-3 py-1.5 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                  <span>
                    Proposed Location: <strong>{activeSwap.meetupLocation}</strong>
                  </span>
                </div>
                <span className="text-stone-400">Zero shipping waste</span>
              </div>}

            {activeSwap.courierTracking && <div className="mt-2.5 text-[11px] text-blue-900 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-blue-700" />
                  <span>
                    Dispatched via <strong>{activeSwap.courierProvider}</strong> · Tracking:{" "}
                    <strong>#{activeSwap.courierTracking}</strong>
                  </span>
                </div>
                <span className="font-semibold text-blue-700">In Transit</span>
              </div>}
          </div>

          {
    /* Messages timeline */
  }
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 max-h-[460px]">
            {currentSwapMessages.map((msg) => {
    const isMine = msg.senderId === currentUser.id;
    if (msg.type === "agreement_confirmed") {
      return <div key={msg.id} className="flex justify-center my-3">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2 text-xs text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>{msg.text}</span>
                    </div>
                  </div>;
    }
    if (msg.type === "shipping_booked") {
      return <div key={msg.id} className="flex justify-center my-3">
                    <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-2 text-xs text-blue-800 flex items-center gap-2">
                      <Truck className="w-4 h-4 text-blue-600" />
                      <span>{msg.text}</span>
                    </div>
                  </div>;
    }
    if (msg.type === "offer_update" || msg.type === "system") {
      return <div key={msg.id} className="flex justify-center my-3">
                    <div className="bg-stone-100 border border-stone-200 rounded-xl px-4 py-2 text-xs text-stone-700 flex items-center gap-2">
                      <ArrowLeftRight className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{msg.text}</span>
                    </div>
                  </div>;
    }
    return <div
      key={msg.id}
      className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}
    >
                  <div
      className={`max-w-md rounded-2xl px-4 py-2.5 text-xs sm:text-sm ${isMine ? "bg-stone-900 text-stone-100 rounded-br-none" : "bg-stone-100 text-stone-900 rounded-bl-none"}`}
    >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-stone-400 mt-1 px-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    })}
                  </span>
                </div>;
  })}
            <div ref={messagesEndRef} />
          </div>

          {
    /* Quick presets & message input */
  }
          <div className="p-4 border-t border-stone-200 bg-stone-50/50">
            <div className="flex flex-wrap gap-2 mb-2 text-[11px]">
              <button
    type="button"
    onClick={() => setInputText("Could you verify sleeve and chest measurements?")}
    className="px-2.5 py-1 bg-white hover:bg-stone-100 border border-stone-200 rounded-lg text-stone-600 transition"
  >
                + Ask measurements
              </button>
              <button
    type="button"
    onClick={() => setInputText("What days are best for you to meet at the swap hub?")}
    className="px-2.5 py-1 bg-white hover:bg-stone-100 border border-stone-200 rounded-lg text-stone-600 transition"
  >
                + Coordinate meetup time
              </button>
              <button
    type="button"
    onClick={() => setInputText("Items look balanced! I am ready to finalize.")}
    className="px-2.5 py-1 bg-white hover:bg-stone-100 border border-stone-200 rounded-lg text-stone-600 transition"
  >
                + Agree to terms
              </button>
            </div>

            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
    type="text"
    placeholder="Type a message to discuss sizing, condition, or meetup time..."
    value={inputText}
    onChange={(e) => setInputText(e.target.value)}
    className="flex-1 px-4 py-2.5 bg-white border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700"
  />
              <button
    type="submit"
    disabled={!inputText.trim()}
    className="px-4 py-2.5 bg-emerald-700 text-white rounded-xl hover:bg-emerald-600 disabled:opacity-40 transition flex items-center justify-center shadow-xs"
  >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {
    /* Modal: Revise / Counter-Offer Offered Garments */
  }
      {showReviseOfferModal && <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-stone-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <h3 className="font-editorial text-lg font-bold text-stone-900 flex items-center gap-2">
                <ArrowLeftRight className="w-5 h-5 text-emerald-700" />
                <span>Revise Offered Wardrobe Items</span>
              </h3>
              <button
    onClick={() => setShowReviseOfferModal(false)}
    className="text-stone-400 hover:text-stone-600 text-xs"
  >
                ✕
              </button>
            </div>

            {actionError && <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {actionError}
              </div>}

            <p className="text-xs text-stone-600">
              Bundle or swap which garments you are offering for{" "}
              <strong>{requestedItem?.title}</strong> (${requestedItem?.estimatedValue}). Revising
              requires re-confirmation from {partner?.name}.
            </p>

            <form onSubmit={handleSaveRevisedOffer} className="space-y-4">
              <div className="max-h-64 overflow-y-auto space-y-2">
                {eligibleMyItems.map((item) => {
    const checked = revisedOfferIds.includes(item.id);
    return <div
      key={item.id}
      onClick={() => setRevisedOfferIds(
        (prev) => prev.includes(item.id) ? prev.filter((x) => x !== item.id) : [...prev, item.id]
      )}
      className={`p-2.5 rounded-xl border cursor-pointer flex items-center gap-3 transition ${checked ? "border-emerald-700 bg-emerald-50/50" : "border-stone-200 hover:bg-stone-50"}`}
    >
                      <img
      src={item.images[0]}
      alt=""
      className="w-10 h-12 rounded-lg object-cover"
    />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-stone-900 truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-emerald-800 font-bold">
                          ${item.estimatedValue} Swap Value
                        </div>
                      </div>
                      <div
      className={`w-5 h-5 rounded-full flex items-center justify-center border ${checked ? "bg-emerald-700 border-emerald-700 text-white" : "border-stone-300 text-transparent"}`}
    >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    </div>;
  })}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
    type="button"
    onClick={() => setShowReviseOfferModal(false)}
    className="px-4 py-2 border border-stone-200 rounded-lg text-xs text-stone-600"
  >
                  Cancel
                </button>
                <button
    type="submit"
    className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-600"
  >
                  Send Counter-Offer
                </button>
              </div>
            </form>
          </div>
        </div>}

      {
    /* Modal: Book Courier Dispatch */
  }
      {showCourierModal && <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-stone-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <h3 className="font-editorial text-lg font-bold text-stone-900 flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-600" />
                <span>Courier Dispatch Booking</span>
              </h3>
              <button
    onClick={() => setShowCourierModal(false)}
    className="text-stone-400 hover:text-stone-600 text-xs"
  >
                ✕
              </button>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Book zero-waste packaging pickup or generate a pre-paid courier label for this
              clothes exchange.
            </p>

            <form onSubmit={handleBookCourier} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Carrier Provider
                </label>
                <select
    value={courierProvider}
    onChange={(e) => setCourierProvider(e.target.value)}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                  <option value="USPS Eco-Ground">USPS Eco-Ground (Carbon-neutral)</option>
                  <option value="NYC Eco-Bike Courier">NYC Local Eco-Bike Messenger</option>
                  <option value="UPS Sustainable Package">UPS Sustainable Delivery</option>
                </select>
              </div>

              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-[11px] text-stone-600 space-y-1">
                <div className="flex justify-between">
                  <span>Shipping Cost:</span>
                  <span className="font-semibold text-stone-900">
                    $0 (Community Barter Hub Voucher)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Delivery:</span>
                  <span className="font-semibold text-stone-900">1 - 2 business days</span>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
    type="button"
    onClick={() => setShowCourierModal(false)}
    className="px-4 py-2 border border-stone-200 rounded-lg text-xs text-stone-600"
  >
                  Cancel
                </button>
                <button
    type="submit"
    className="px-4 py-2 bg-blue-700 text-white rounded-lg text-xs font-semibold hover:bg-blue-600"
  >
                  Generate Tracking & Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>}

      {
    /* Modal: Report Condition / Swap Dispute */
  }
      {showDisputeModal && <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-stone-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <h3 className="font-editorial text-lg font-bold text-stone-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span>Open Swap Mediation Dispute</span>
              </h3>
              <button
    onClick={() => setShowDisputeModal(false)}
    className="text-stone-400 hover:text-stone-600 text-xs"
  >
                ✕
              </button>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Our Trust & Sustainability moderators review disputes to facilitate fair solutions,
              dry-cleaning vouchers, or return logistics.
            </p>

            <form onSubmit={handleSubmitDispute} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Dispute Reason
                </label>
                <select
    value={disputeReason}
    onChange={(e) => setDisputeReason(
      e.target.value
    )}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                  <option value="Condition Mismatched">
                    Condition Mismatched (Stain / tear / undisclosed wear)
                  </option>
                  <option value="Item Not Shipped">
                    Item Not Dispatched / Partner unresponsive
                  </option>
                  <option value="Counterfeit Brand">Brand Authenticity Concern</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Details & Evidence Description
                </label>
                <textarea
    rows={3}
    value={disputeDescription}
    onChange={(e) => setDisputeDescription(e.target.value)}
    placeholder="Explain the discrepancy and what resolution you propose..."
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:ring-1 focus:ring-emerald-700"
    required
  />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
    type="button"
    onClick={() => setShowDisputeModal(false)}
    className="px-4 py-2 border border-stone-200 rounded-lg text-xs text-stone-600"
  >
                  Cancel
                </button>
                <button
    type="submit"
    className="px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-semibold hover:bg-red-500"
  >
                  Submit Dispute to Admin Hub
                </button>
              </div>
            </form>
          </div>
        </div>}
    </div>;
};
export {
  ChatPage
};
