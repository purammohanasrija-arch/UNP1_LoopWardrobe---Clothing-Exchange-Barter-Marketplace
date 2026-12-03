import { useState, useEffect } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  Users,
  Layers,
  Trash2,
  BarChart3,
  Search,
  ArrowLeftRight,
  Download,
  CheckCircle2,
  UserCheck,
  Ban,
  AlertCircle,
  Lock
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { calculateEnvironmentalImpact } from "../utils/calculator";
const AdminPage = () => {
  const {
    currentUser,
    items,
    users,
    swaps,
    disputes,
    adminAnalytics,
    fetchAdminOverview,
    moderateUser,
    deleteItem,
    resolveDispute,
    getAdminStatus,
    claimAdminPasscode,
    loginAsAdmin,
    setCurrentPage,
    navigateToItem
  } = useApp();
  const [activeTab, setActiveTab] = useState("disputes");
  const [listingSearch, setListingSearch] = useState("");
  const [swapStatusFilter, setSwapStatusFilter] = useState("all");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [selectedDisputeId, setSelectedDisputeId] = useState(
    disputes[0]?.id ?? null
  );
  const [resolutionText, setResolutionText] = useState(
    "Issued $25 eco-cleaning voucher to settle condition mismatch."
  );
  const [adminNotesInput, setAdminNotesInput] = useState("");
  const [adminPasscode, setAdminPasscode] = useState("");
  const [adminStatus, setAdminStatus] = useState(null);
  const [authError, setAuthError] = useState(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const isAdmin = Boolean(currentUser?.isAdmin);
  useEffect(() => {
    if (!isAdmin) {
      void getAdminStatus().then(setAdminStatus).catch(() => {
      });
    } else {
      void fetchAdminOverview().catch(() => {
      });
    }
  }, [fetchAdminOverview, getAdminStatus, isAdmin]);
  useEffect(() => {
    if (disputes.length > 0 && !selectedDisputeId) {
      setSelectedDisputeId(disputes[0].id);
    }
  }, [disputes, selectedDisputeId]);
  const handleAdminAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const needsClaim = adminStatus && !adminStatus.configuredByEnv && !adminStatus.claimed;
      if (needsClaim) {
        await claimAdminPasscode(adminPasscode);
      } else {
        await loginAsAdmin(adminPasscode);
      }
      setAdminPasscode("");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Admin sign-in failed.");
    } finally {
      setAuthSubmitting(false);
    }
  };
  if (!isAdmin) {
    const needsClaim = adminStatus && !adminStatus.configuredByEnv && !adminStatus.claimed;
    return <div className="max-w-lg mx-auto px-4 py-14">
        <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Restricted Moderator Area</span>
          </div>

          <div>
            <h1 className="font-editorial text-2xl font-bold text-stone-900">
              {needsClaim ? "Initialize Moderator Passcode" : "Admin Hub Sign In"}
            </h1>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">
              {currentUser ? `Signed in as ${currentUser.name} (standard swapper). Moderator credentials are required to access dispute mediation, user moderation, and analytics.` : "Authenticate with your administrator passcode to open the Trust, Dispute Mediation, and Analytics Hub."}
            </p>
          </div>

          {authError && <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>}

          <form onSubmit={handleAdminAuthSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                {needsClaim ? "Set First-Run Admin Passcode (min 8 characters)" : "Administrator Passcode"}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
      type="password"
      required
      minLength={needsClaim ? 8 : 1}
      value={adminPasscode}
      onChange={(e) => setAdminPasscode(e.target.value)}
      placeholder="Enter moderator passcode"
      className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
    />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
      type="button"
      onClick={() => setCurrentPage("browse")}
      className="px-4 py-2.5 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50"
    >
                Back to Marketplace
              </button>
              <button
      type="submit"
      disabled={authSubmitting}
      className="flex-1 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 disabled:opacity-50 transition"
    >
                {authSubmitting ? "Verifying..." : needsClaim ? "Claim Admin Access" : "Unlock Admin Hub"}
              </button>
            </div>
          </form>
        </div>
      </div>;
  }
  const selectedDispute = disputes.find((d) => d.id === selectedDisputeId) || disputes[0] || null;
  const totalSwapsCompleted = swaps.filter((s) => s.status === "completed").length;
  const globalImpact = calculateEnvironmentalImpact(totalSwapsCompleted + 35);
  const filteredItems = items.filter(
    (i) => i.title.toLowerCase().includes(listingSearch.toLowerCase()) || i.brand.toLowerCase().includes(listingSearch.toLowerCase())
  );
  const filteredSwaps = swaps.filter(
    (s) => swapStatusFilter === "all" ? true : s.status === swapStatusFilter
  );
  const handleResolve = async (e) => {
    e.preventDefault();
    if (!selectedDispute) return;
    await resolveDispute(
      selectedDispute.id,
      resolutionText,
      adminNotesInput.trim() || "Admin investigated and settled smoothly.",
      "resolved"
    );
    setAdminNotesInput("");
  };
  const handleDownloadCsv = () => {
    const rows = [
      ["Metric", "Value"],
      ["Total Listings", String(adminAnalytics?.totalListings ?? items.length)],
      ["Available Listings", String(adminAnalytics?.availableListings ?? 0)],
      ["Registered Swappers", String(adminAnalytics?.totalUsers ?? users.length)],
      ["Active Swappers", String(adminAnalytics?.activeUsers ?? users.length)],
      ["Total Swap Requests", String(adminAnalytics?.totalSwaps ?? swaps.length)],
      ["Completed Swaps", String(adminAnalytics?.completedSwaps ?? totalSwapsCompleted)],
      ["Completion Rate (%)", String(adminAnalytics?.completionRate ?? 0)],
      ["Local Meetup Ratio (%)", String(adminAnalytics?.localMeetupRatio ?? 0)],
      ["Average Value Delta ($)", String(adminAnalytics?.avgValueDelta ?? 0)],
      ["Average Messages Per Swap", String(adminAnalytics?.avgMessagesPerSwap ?? 0)],
      ["Open Disputes", String(adminAnalytics?.openDisputes ?? 0)],
      ["Estimated Textile Diverted (kg)", String(globalImpact.wasteKg)],
      ["Estimated CO2 Prevented (kg)", String(globalImpact.co2Kg)]
    ];
    const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `loopwardrobe-admin-report-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {
    /* Admin Top Header & Platform Statistics */
  }
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Trust & Sustainability Moderation Panel</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white">
              Platform Administration & Dispute Resolution
            </h1>
            <p className="text-xs text-stone-400 mt-1">
              Supervising circular clothes exchanges, swapper accounts, dispute mediation, and
              live sustainability KPIs.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs bg-stone-800 px-3.5 py-2 rounded-xl border border-stone-700">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              Moderator: <strong>{currentUser?.name}</strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-stone-800">
          <div className="bg-stone-800/60 p-3.5 rounded-xl border border-stone-700/60">
            <div className="text-[11px] text-stone-400 uppercase font-semibold">Total Listings</div>
            <div className="text-xl font-bold text-white mt-0.5">{items.length} garments</div>
          </div>
          <div className="bg-stone-800/60 p-3.5 rounded-xl border border-stone-700/60">
            <div className="text-[11px] text-stone-400 uppercase font-semibold">
              Swaps in Progress
            </div>
            <div className="text-xl font-bold text-white mt-0.5">
              {swaps.filter(
    (s) => s.status !== "completed" && s.status !== "declined" && s.status !== "cancelled"
  ).length}{" "}
              active
            </div>
          </div>
          <div className="bg-stone-800/60 p-3.5 rounded-xl border border-stone-700/60">
            <div className="text-[11px] text-stone-400 uppercase font-semibold">Open Disputes</div>
            <div className="text-xl font-bold text-amber-400 mt-0.5">
              {disputes.filter((d) => d.status === "open" || d.status === "investigating").length}{" "}
              pending
            </div>
          </div>
          <div className="bg-stone-800/60 p-3.5 rounded-xl border border-stone-700/60">
            <div className="text-[11px] text-stone-400 uppercase font-semibold">
              Textile Diverted
            </div>
            <div className="text-xl font-bold text-emerald-400 mt-0.5">{globalImpact.wasteKg} kg</div>
          </div>
        </div>
      </div>

      {
    /* Admin Tabs */
  }
      <div className="flex items-center gap-2 overflow-x-auto border-b border-stone-200 pb-2">
        <button
    onClick={() => setActiveTab("disputes")}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${activeTab === "disputes" ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <span>Disputes ({disputes.length})</span>
        </button>

        <button
    onClick={() => setActiveTab("swaps")}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${activeTab === "swaps" ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
          <ArrowLeftRight className="w-4 h-4" />
          <span>Swap Activities ({swaps.length})</span>
        </button>

        <button
    onClick={() => setActiveTab("listings")}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${activeTab === "listings" ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
          <Layers className="w-4 h-4" />
          <span>Listing Moderation ({items.length})</span>
        </button>

        <button
    onClick={() => setActiveTab("users")}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${activeTab === "users" ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
          <Users className="w-4 h-4" />
          <span>User Management ({users.length})</span>
        </button>

        <button
    onClick={() => setActiveTab("analytics")}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${activeTab === "analytics" ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
          <BarChart3 className="w-4 h-4" />
          <span>Sustainability & KPIs</span>
        </button>
      </div>

      {
    /* Tab 1: Dispute Resolution Center */
  }
      {activeTab === "disputes" && <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
            <div className="p-4 border-b border-stone-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-800">
                Escalated Swapper Issues ({disputes.length})
              </h3>
            </div>

            <div className="divide-y divide-stone-100 p-2 space-y-1">
              {disputes.map((d) => {
    const reporter = users.find((u) => u.id === d.reporterId) || users[0];
    const isSelected = selectedDispute?.id === d.id;
    return <div
      key={d.id}
      onClick={() => setSelectedDisputeId(d.id)}
      className={`p-3.5 rounded-xl cursor-pointer transition ${isSelected ? "bg-amber-50/70 ring-1 ring-amber-500/40" : "hover:bg-stone-50"}`}
    >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-stone-900">{d.reason}</span>
                      <span
      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${d.status === "resolved" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}
    >
                        {d.status}
                      </span>
                    </div>

                    <p className="text-xs text-stone-600 line-clamp-2">{d.description}</p>

                    <div className="flex items-center justify-between mt-2 text-[11px] text-stone-400">
                      <span>Reported by: {reporter?.name}</span>
                      <span>{new Date(d.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>;
  })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-6 shadow-xs flex flex-col justify-between">
            {selectedDispute ? <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Dispute Reference #{selectedDispute.id}
                    </span>
                    <span
    className={`text-xs font-bold px-2.5 py-0.5 rounded uppercase ${selectedDispute.status === "resolved" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}
  >
                      {selectedDispute.status}
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-stone-900 mt-1">
                    {selectedDispute.reason}
                  </h3>
                </div>

                <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs space-y-2">
                  <div className="font-semibold text-stone-800">Swapper Statement:</div>
                  <p className="text-stone-600 leading-relaxed">{selectedDispute.description}</p>
                </div>

                {selectedDispute.adminNotes && <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900">
                    <span className="font-semibold block mb-0.5">Moderator Notes:</span>
                    <span>{selectedDispute.adminNotes}</span>
                  </div>}

                {selectedDispute.resolution && <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900">
                    <span className="font-semibold block mb-0.5">Final Resolution:</span>
                    <span>{selectedDispute.resolution}</span>
                  </div>}

                {selectedDispute.status !== "resolved" && <form onSubmit={handleResolve} className="space-y-3 pt-3 border-t border-stone-100">
                    <label className="block text-xs font-semibold text-stone-800">
                      Moderator Investigation Notes (Optional):
                    </label>
                    <input
    type="text"
    value={adminNotesInput}
    onChange={(e) => setAdminNotesInput(e.target.value)}
    placeholder="Add internal review notes..."
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
  />
                    <label className="block text-xs font-semibold text-stone-800">
                      Administrative Resolution:
                    </label>
                    <textarea
    rows={2}
    value={resolutionText}
    onChange={(e) => setResolutionText(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs"
    placeholder="e.g., Issued dry-cleaning voucher, facilitated courier return..."
    required
  />
                    <div className="flex flex-wrap items-center gap-2">
                      {selectedDispute.status === "open" && <button
    type="button"
    onClick={() => void resolveDispute(
      selectedDispute.id,
      "",
      adminNotesInput || "Marked under active moderator investigation.",
      "investigating"
    )}
    className="px-4 py-2 border border-amber-300 bg-amber-50 text-amber-900 rounded-xl text-xs font-semibold hover:bg-amber-100"
  >
                          Mark Investigating
                        </button>}
                      <button
    type="submit"
    className="px-4 py-2 bg-emerald-700 text-white rounded-xl text-xs font-semibold hover:bg-emerald-600"
  >
                        Resolve Dispute & Close Case
                      </button>
                    </div>
                  </form>}
              </div> : <div className="text-center py-12 text-stone-400 text-xs">
                Select a dispute from the queue to review evidence.
              </div>}
          </div>
        </div>}

      {
    /* Tab 2: Swap Activities Monitor */
  }
      {activeTab === "swaps" && <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-800">
              Platform Swap Activity Ledger ({filteredSwaps.length})
            </h3>
            <select
    value={swapStatusFilter}
    onChange={(e) => setSwapStatusFilter(e.target.value)}
    className="px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-700"
  >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="negotiating">Negotiating</option>
              <option value="accepted">Accepted</option>
              <option value="in_transit">In Transit</option>
              <option value="completed">Completed</option>
              <option value="declined">Declined</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-3">Swap ID</th>
                  <th className="p-3">Participants</th>
                  <th className="p-3">Requested Garment</th>
                  <th className="p-3">Offered Garment(s)</th>
                  <th className="p-3">Logistics</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredSwaps.map((s) => {
    const req = users.find((u) => u.id === s.requesterId);
    const rec = users.find((u) => u.id === s.receiverId);
    const target = items.find((i) => i.id === s.requestedItemId);
    const offered = items.filter((i) => s.offeredItemIds.includes(i.id));
    const offeredVal = offered.reduce((sum, o) => sum + o.estimatedValue, 0);
    return <tr key={s.id} className="hover:bg-stone-50/60">
                      <td className="p-3 font-mono text-[11px] text-stone-500">{s.id}</td>
                      <td className="p-3">
                        <div className="font-semibold text-stone-900">
                          {req?.name || s.requesterId} → {rec?.name || s.receiverId}
                        </div>
                        <div className="text-[11px] text-stone-400">
                          Updated {new Date(s.updatedAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="font-medium text-stone-800">{target?.title || "Deleted item"}</div>
                        <div className="text-[11px] text-emerald-700 font-semibold">
                          ${target?.estimatedValue ?? 0}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="font-medium text-stone-800">
                          {offered.map((o) => o.title).join(" + ") || "\u2014"}
                        </div>
                        <div className="text-[11px] text-stone-500">${offeredVal} total</div>
                      </td>
                      <td className="p-3 text-stone-600">{s.exchangeMethod}</td>
                      <td className="p-3">
                        <span
      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${s.status === "completed" ? "bg-emerald-100 text-emerald-800" : s.status === "declined" || s.status === "cancelled" ? "bg-red-100 text-red-700" : s.status === "in_transit" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"}`}
    >
                          {s.status.replace("_", " ")}
                        </span>
                      </td>
                    </tr>;
  })}
              </tbody>
            </table>
          </div>
        </div>}

      {
    /* Tab 3: Listing Moderation */
  }
      {activeTab === "listings" && <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs space-y-4 p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-800">
              Active Marketplace Inventory ({items.length})
            </h3>
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
    type="text"
    placeholder="Search listings..."
    value={listingSearch}
    onChange={(e) => setListingSearch(e.target.value)}
    className="w-full pl-8 pr-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-3">Garment</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Swap Value</th>
                  <th className="p-3">Condition</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Moderator Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredItems.map((item) => <tr key={item.id} className="hover:bg-stone-50/60">
                    <td className="p-3">
                      <div className="flex items-center gap-3">
                        <img
    src={item.images[0]}
    alt=""
    className="w-9 h-11 rounded-lg object-cover ring-1 ring-stone-200"
  />
                        <div>
                          <span className="font-semibold text-stone-900 block">{item.title}</span>
                          <span className="text-[11px] text-stone-400">
                            {item.brand} · Size {item.size}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-stone-600">{item.category}</td>
                    <td className="p-3 font-bold text-emerald-800">${item.estimatedValue}</td>
                    <td className="p-3 text-stone-600">{item.condition}</td>
                    <td className="p-3">
                      <span
    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${item.status === "available" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}
  >
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {confirmDeleteId === item.id ? <div className="inline-flex items-center gap-1.5">
                          <button
    onClick={() => setConfirmDeleteId(null)}
    className="px-2 py-1 bg-stone-100 rounded text-[11px] text-stone-700"
  >
                            Cancel
                          </button>
                          <button
    onClick={() => {
      void deleteItem(item.id);
      setConfirmDeleteId(null);
    }}
    className="px-2 py-1 bg-red-600 text-white rounded text-[11px] font-semibold"
  >
                            Confirm
                          </button>
                        </div> : <div className="flex items-center justify-end gap-2">
                          <button
    onClick={() => navigateToItem(item.id)}
    className="px-2 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded text-[11px]"
  >
                            View
                          </button>
                          <button
    onClick={() => setConfirmDeleteId(item.id)}
    className="p-1 text-red-600 hover:bg-red-50 rounded"
    title="Remove Listing"
  >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>}
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>}

      {
    /* Tab 4: User Management */
  }
      {activeTab === "users" && <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-800">
            Registered Swappers & Trust Profiles ({users.length})
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {users.map((u) => {
    const isSuspended = u.status === "suspended";
    const isSelf = u.id === currentUser?.id;
    return <div
      key={u.id}
      className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${isSuspended ? "border-red-200 bg-red-50/40" : "border-stone-200 bg-stone-50/50"}`}
    >
                  <div className="flex items-start gap-4">
                    <img
      src={u.avatar}
      alt=""
      className="w-12 h-12 rounded-xl object-cover ring-1 ring-stone-200 shrink-0"
    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-xs text-stone-900 truncate">
                          {u.name}
                        </span>
                        <span className="text-xs font-semibold text-stone-700 shrink-0">
                          {u.rating} ★
                        </span>
                      </div>
                      <div className="text-[11px] text-stone-500">
                        {u.username} · {u.neighborhood}, {u.location}
                      </div>
                      <p className="text-[11px] text-stone-600 mt-1 line-clamp-1">{u.bio}</p>

                      <div className="mt-2 text-[10px] text-stone-500 flex flex-wrap items-center justify-between gap-2">
                        <span>{u.totalSwaps} completed swaps</span>
                        <span className="text-emerald-700 font-semibold">
                          {u.ecoImpact.co2SavedKg} kg CO₂ saved
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-stone-200/70 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-2 font-semibold">
                      <span className={u.isVerified ? "text-emerald-700" : "text-stone-400"}>
                        {u.isVerified ? "Verified Account" : "Unverified"}
                      </span>
                      <span>·</span>
                      <span className={isSuspended ? "text-red-700" : "text-stone-600"}>
                        {isSuspended ? "Suspended" : "Active"}
                      </span>
                    </div>

                    {!isSelf && <div className="flex items-center gap-2">
                        <button
      onClick={() => void moderateUser(u.id, { isVerified: !u.isVerified })}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 text-stone-700 font-medium"
    >
                          <UserCheck className="w-3 h-3 text-emerald-700" />
                          <span>{u.isVerified ? "Unverify" : "Verify"}</span>
                        </button>
                        <button
      onClick={() => void moderateUser(u.id, {
        status: isSuspended ? "active" : "suspended"
      })}
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-medium border ${isSuspended ? "bg-emerald-700 text-white border-emerald-700 hover:bg-emerald-600" : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"}`}
    >
                          <Ban className="w-3 h-3" />
                          <span>{isSuspended ? "Reactivate" : "Suspend"}</span>
                        </button>
                      </div>}
                  </div>
                </div>;
  })}
          </div>
        </div>}

      {
    /* Tab 5: Dynamic Platform Sustainability Analytics */
  }
      {activeTab === "analytics" && <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-stone-800">
                Live Marketplace & Circular Economy KPIs
              </h3>
              <p className="text-xs text-stone-500">
                Computed directly from active listings, swap negotiations, and barter message logs.
              </p>
            </div>
            <button
    onClick={handleDownloadCsv}
    className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition shrink-0"
  >
              <Download className="w-4 h-4" />
              <span>Export CSV Report</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                Barter Trade Completion Rate
              </div>
              <div className="text-3xl font-bold text-stone-900">
                {adminAnalytics?.completionRate ?? 0}%
              </div>
              <p className="text-xs text-stone-500 mt-2">
                Swappers average{" "}
                <strong>{adminAnalytics?.avgMessagesPerSwap ?? 0} negotiation messages</strong> per
                proposed exchange.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                Local In-Person Meetup Ratio
              </div>
              <div className="text-3xl font-bold text-emerald-700">
                {adminAnalytics?.localMeetupRatio ?? 0}%
              </div>
              <p className="text-xs text-stone-500 mt-2">
                Share of swaps coordinated at local NYC drop hubs and neighborhood meetup spots.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                Average Value Equity Delta
              </div>
              <div className="text-3xl font-bold text-stone-900">
                ±${(adminAnalytics?.avgValueDelta ?? 0).toFixed(2)}
              </div>
              <p className="text-xs text-stone-500 mt-2">
                Average credit value difference between requested and offered garments across{" "}
                {adminAnalytics?.totalSwaps ?? swaps.length} swaps.
              </p>
            </div>
          </div>

          {adminAnalytics?.categoryCounts && <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800">
                Active Inventory by Clothing Category
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {Object.entries(adminAnalytics.categoryCounts).map(([category, count]) => <div
    key={category}
    className="p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between"
  >
                    <span className="font-medium text-stone-700 truncate">{category}</span>
                    <span className="font-bold text-stone-900">{count}</span>
                  </div>)}
              </div>
            </div>}
        </div>}
    </div>;
};
export {
  AdminPage
};
