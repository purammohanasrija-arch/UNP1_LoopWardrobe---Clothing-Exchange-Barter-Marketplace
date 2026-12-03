import { useState } from "react";
import {
  BookOpen,
  Check
} from "lucide-react";
const PrdDocumentPage = () => {
  const [activeSection, setActiveSection] = useState("executive");
  const sections = [
    { id: "executive", title: "1. Executive Summary & Context" },
    { id: "problem", title: "2. Problem Statement & Objectives" },
    { id: "scope", title: "3. Scope of Work (Phase 1 vs Future)" },
    { id: "modules", title: "4. Functional System Modules" },
    { id: "userflows", title: "5. End-to-End User & Admin Flows" },
    { id: "datakpis", title: "6. Data Schemas & KPIs" },
    { id: "architecture", title: "7. Technical Architecture & Calculations" }
  ];
  return <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {
    /* Banner */
  }
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
          <BookOpen className="w-4 h-4" />
          <span>Product Requirements Document (PRD)</span>
        </div>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white mb-2">
          Clothing Exchange & Swap Marketplace Specification
        </h1>
        <p className="text-xs sm:text-sm text-stone-300 max-w-2xl leading-relaxed">
          Comprehensive engineering architecture, barter economy mechanics, algorithmic valuation models, and trust & safety guidelines.
        </p>
      </div>

      {
    /* Navigation tabs for PRD */
  }
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-stone-200 scrollbar-none">
        {sections.map((s) => <button
    key={s.id}
    onClick={() => setActiveSection(s.id)}
    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeSection === s.id ? "bg-stone-900 text-white shadow-xs" : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"}`}
  >
            {s.title}
          </button>)}
      </div>

      {
    /* Section Content */
  }
      <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-10 shadow-xs space-y-8">
        
        {activeSection === "executive" && <div className="space-y-6">
            <h2 className="font-editorial text-2xl font-bold text-stone-900">
              1. Executive Summary & Context
            </h2>
            <div className="prose prose-stone text-xs sm:text-sm leading-relaxed text-stone-700 space-y-4">
              <p>
                Fast fashion has drastically accelerated global textile consumption, resulting in 92 million tons of textile waste discarded each year. While conventional resale platforms focus on monetary liquidation and cash transactions, significant friction exists for individuals wishing to cycle pre-loved items without complex fee structures, listing commissions, or seller payouts.
              </p>
              <p>
                <strong>LoopWardrobe</strong> establishes a dedicated <em>zero-currency clothing exchange and barter marketplace</em>. 
                Users list wearable garments, explore nearby wardrobes through geographic proximity filtering, evaluate equitable trades via an automated Swap Value Calculator, and negotiate direct bilateral trades via an in-app messaging interface.
              </p>
              
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-950 text-xs space-y-2">
                <span className="font-bold block text-sm">Key Environmental Impact Anchor:</span>
                <p>
                  Extending the active life of clothing by just nine months reduces carbon emissions, water use, and waste footprints by approximately 20% to 30% each (WRAP UK / Ellen MacArthur Foundation).
                </p>
              </div>
            </div>
          </div>}

        {activeSection === "problem" && <div className="space-y-6">
            <h2 className="font-editorial text-2xl font-bold text-stone-900">
              2. Problem Statement & Core Objectives
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
              <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
                <h3 className="font-bold text-stone-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500" />
                  <span>The Problems Addressed</span>
                </h3>
                <ul className="space-y-2 text-stone-600 list-disc list-inside">
                  <li>Millions of wearable garments sit idle in wardrobes due to cumbersome donation or resale hurdles.</li>
                  <li>Traditional e-commerce platforms focus exclusively on monetary buying and selling.</li>
                  <li>Resale apps impose steep transaction fees, payout delays, and volatile pricing algorithms.</li>
                  <li>Absence of specialized barter platforms optimized for fair garment valuation.</li>
                  <li>High carbon cost of return shipping and fast-fashion packaging waste.</li>
                </ul>
              </div>

              <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
                <h3 className="font-bold text-stone-900 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  <span>Strategic Objectives</span>
                </h3>
                <ul className="space-y-2 text-stone-600 list-disc list-inside">
                  <li>Deliver an intuitive barter experience entirely free of monetary payment processing.</li>
                  <li>Provide automated Swap Value Calculations to establish fair trade baselines without haggling.</li>
                  <li>Facilitate location-based matching and physical swap hubs to minimize shipping footprints.</li>
                  <li>Enable real-time negotiation chat and agreement confirmations between trading partners.</li>
                  <li>Empower community trust with an active admin dispute resolution center.</li>
                </ul>
              </div>
            </div>
          </div>}

        {activeSection === "scope" && <div className="space-y-6">
            <h2 className="font-editorial text-2xl font-bold text-stone-900">
              3. Scope of Work (Phased Implementation)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
              <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block">
                  In Scope (Phase 1 Delivered)
                </span>
                <ul className="space-y-2 text-stone-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>User Registration & Multi-Persona Profile Switcher</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Clothing Listing System with Photo Presets & Attributes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Swap Request & Multi-Item Bundle Proposal Module</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Direct Negotiation Chat & Agreement Lock Mechanics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Swap Value Calculator with Brand & Condition Multipliers</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Location-Based Radius Matching & Verified NYC Swap Hubs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Admin Management Panel with Dispute Resolution Center</span>
                  </li>
                </ul>
              </div>

              <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block">
                  Out of Scope (Phase 1 Exclusions)
                </span>
                <ul className="space-y-2 text-stone-500">
                  <li>• Online monetary payment gateways (barter only)</li>
                  <li>• Augmented Reality (AR) virtual try-on mirrors</li>
                  <li>• AI-powered algorithmic style recommendation feeds</li>
                  <li>• Native iOS / Android binary packaging (responsive web standard)</li>
                </ul>
              </div>
            </div>
          </div>}

        {activeSection === "modules" && <div className="space-y-6">
            <h2 className="font-editorial text-2xl font-bold text-stone-900">
              4. Functional System Modules
            </h2>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h4 className="font-bold text-stone-900 mb-1">User Module</h4>
                <p className="text-stone-600">
                  Profile creation, bio, location coordinates, ratings, badges (Verified Swapper, Fabric Scholar), response time metrics, and cumulative eco-impact indicators (CO₂ and water saved).
                </p>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h4 className="font-bold text-stone-900 mb-1">Clothing Listing Module</h4>
                <p className="text-stone-600">
                  Title, category, subcategory, brand tier, size, condition ratings, color, fabric composition, original retail cost, and real-time automated swap credit valuation.
                </p>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h4 className="font-bold text-stone-900 mb-1">Swap Request & Negotiation Module</h4>
                <p className="text-stone-600">
                  Allows selecting single or bundled garments to exchange, presents real-time trade fairness equity score, and supports bilateral agreement confirmation locks.
                </p>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h4 className="font-bold text-stone-900 mb-1">Swap Value Calculator</h4>
                <p className="text-stone-600">
                  Non-monetary valuation model based on brand depreciation factors, wear condition multipliers, and material bonuses. Provides trade balance advice.
                </p>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h4 className="font-bold text-stone-900 mb-1">Location Matching & Courier Integration</h4>
                <p className="text-stone-600">
                  Haversine distance calculation in miles, radius filtering, verified NYC swap hub coordinates, and courier dispatch tracking generation.
                </p>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
                <h4 className="font-bold text-stone-900 mb-1">Admin Hub & Dispute Resolution</h4>
                <p className="text-stone-600">
                  Moderator triage queue for condition mismatches, shipping discrepancies, listing deletions, and circular economy KPI reporting.
                </p>
              </div>
            </div>
          </div>}

        {activeSection === "userflows" && <div className="space-y-6">
            <h2 className="font-editorial text-2xl font-bold text-stone-900">
              5. End-to-End User & Admin Flows
            </h2>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                <h4 className="font-bold text-stone-900">Primary Swapper User Journey</h4>
                <ol className="list-decimal list-inside space-y-1 text-stone-600">
                  <li><strong>List:</strong> User registers profile and uploads garments with brand, size, and condition details.</li>
                  <li><strong>Browse:</strong> Filter available clothes by distance, category, and swap credit value.</li>
                  <li><strong>Propose:</strong> Select a desired garment, pair it with item(s) from own wardrobe, check the Barter Equity Meter, and send swap proposal.</li>
                  <li><strong>Negotiate:</strong> Chat directly with partner, clarify measurements or photos, choose local hub or courier.</li>
                  <li><strong>Confirm:</strong> Both swappers click "Confirm Swap Agreement".</li>
                  <li><strong>Complete:</strong> Garments exchanged at hub or courier delivered; eco impact scores increment.</li>
                </ol>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                <h4 className="font-bold text-stone-900">Moderator & Admin Journey</h4>
                <ol className="list-decimal list-inside space-y-1 text-stone-600">
                  <li><strong>Monitor:</strong> Review incoming platform swap activities and live listings.</li>
                  <li><strong>Moderate:</strong> Remove prohibited, counterfeit, or miscategorized items.</li>
                  <li><strong>Mediate:</strong> Review open dispute tickets (e.g., hidden stains or undisclosed alterations), examine statements, and issue resolution credit or return mandate.</li>
                </ol>
              </div>
            </div>
          </div>}

        {activeSection === "datakpis" && <div className="space-y-6">
            <h2 className="font-editorial text-2xl font-bold text-stone-900">
              6. Data Requirements & KPIs
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                <h4 className="font-bold text-stone-900">Key Performance Indicators (KPIs)</h4>
                <ul className="space-y-1 text-stone-600">
                  <li>• Total active clothing listings on marketplace</li>
                  <li>• Swap Proposal Conversion Rate (proposals to completed swaps)</li>
                  <li>• Local Meetup vs Courier Shipping ratio</li>
                  <li>• Net CO₂ emissions diverted (kg) & freshwater conserved (L)</li>
                  <li>• Average trade fairness delta (±$)</li>
                </ul>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
                <h4 className="font-bold text-stone-900">Data Models</h4>
                <ul className="space-y-1 text-stone-600">
                  <li>• <strong>User:</strong> id, name, location, lat/lng, rating, totalSwaps, ecoImpact</li>
                  <li>• <strong>ClothingItem:</strong> id, title, category, brandTier, condition, estimatedValue</li>
                  <li>• <strong>SwapRequest:</strong> id, requestedItemId, offeredItemIds, status, confirmations</li>
                  <li>• <strong>ChatMessage:</strong> id, swapRequestId, senderId, text, type, timestamp</li>
                  <li>• <strong>Dispute:</strong> id, swapRequestId, reporterId, reason, status, resolution</li>
                </ul>
              </div>
            </div>
          </div>}

        {activeSection === "architecture" && <div className="space-y-6">
            <h2 className="font-editorial text-2xl font-bold text-stone-900">
              7. Technical Architecture &amp; Calculations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                <h4 className="font-bold text-stone-900">Frontend</h4>
                <p className="text-stone-600">
                  HTML5, CSS3, JavaScript, React.js (React 19 + Vite), and Tailwind CSS.
                </p>
              </div>
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                <h4 className="font-bold text-stone-900">Backend &amp; Database</h4>
                <p className="text-stone-600">
                  Node.js with Express.js REST API, backed by PostgreSQL with Drizzle ORM.
                </p>
              </div>
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                <h4 className="font-bold text-stone-900">Media Storage &amp; Auth</h4>
                <p className="text-stone-600">
                  Cloud &amp; URL-based image/report storage alongside Firebase Authentication (Google Sign-In).
                </p>
              </div>
              <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                <h4 className="font-bold text-stone-900">Deployment</h4>
                <p className="text-stone-600">
                  Frontend SPA deployed on Vercel; Express.js API and PostgreSQL hosted on Render.
                </p>
              </div>
            </div>

            <div className="p-5 bg-stone-900 text-stone-100 rounded-2xl space-y-3 text-xs sm:text-sm">
              <h4 className="font-bold text-emerald-400">Valuation Formula:</h4>
              <pre className="p-3 bg-stone-800 rounded-xl text-stone-200 font-mono text-xs overflow-x-auto">
{`SwapValue = OriginalPrice * BrandTierMult * ConditionMult * CategoryMult * MaterialBonus`}
              </pre>
              <p className="text-stone-300 text-xs">
                Where BrandTierMult ranges from 0.30 (Fast Fashion) to 0.75 (Sustainable/Heritage), ConditionMult ranges from 0.60 to 1.0, and natural fibers (wool, silk, linen) receive durability bonuses.
              </p>
            </div>
          </div>}

      </div>
    </div>;
};
export {
  PrdDocumentPage
};
