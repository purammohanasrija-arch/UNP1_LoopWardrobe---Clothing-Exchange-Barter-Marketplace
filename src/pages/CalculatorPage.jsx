import { useState } from "react";
import {
  Calculator,
  Leaf,
  Info
} from "lucide-react";
import {
  calculateSwapValue,
  evaluateTradeFairness,
  calculateEnvironmentalImpact,
  BRAND_TIER_WEIGHTS,
  CONDITION_WEIGHTS,
  CATEGORY_MULTIPLIERS
} from "../utils/calculator";
import { useApp } from "../context/AppContext";
const CalculatorPage = () => {
  const { items, navigateToItem, setCurrentPage } = useApp();
  const [activeMode, setActiveMode] = useState("compare");
  const [singleCategory, setSingleCategory] = useState("Jackets & Coats");
  const [singleBrandTier, setSingleBrandTier] = useState("Contemporary");
  const [singleCondition, setSingleCondition] = useState("Like New");
  const [singlePrice, setSinglePrice] = useState(250);
  const [singleMaterial, setSingleMaterial] = useState("Wool blend");
  const [singleIsVintage, setSingleIsVintage] = useState(false);
  const [itemAPrice, setItemAPrice] = useState(220);
  const [itemABrandTier, setItemABrandTier] = useState("Sustainable/Heritage");
  const [itemACondition, setItemACondition] = useState("Like New");
  const [itemACategory, setItemACategory] = useState("Jackets & Coats");
  const [itemBPrice, setItemBPrice] = useState(190);
  const [itemBBrandTier, setItemBBrandTier] = useState("Contemporary");
  const [itemBCondition, setItemBCondition] = useState("Brand New (Tags)");
  const [itemBCategory, setItemBCategory] = useState("Knitwear & Sweaters");
  const [swapGarmentCount, setSwapGarmentCount] = useState(3);
  const eco = calculateEnvironmentalImpact(swapGarmentCount);
  const singleResult = calculateSwapValue({
    category: singleCategory,
    brand: "Custom",
    brandTier: singleBrandTier,
    condition: singleCondition,
    originalPrice: singlePrice,
    material: singleMaterial,
    isVintage: singleIsVintage
  });
  const itemAResult = calculateSwapValue({
    category: itemACategory,
    brand: "Item A",
    brandTier: itemABrandTier,
    condition: itemACondition,
    originalPrice: itemAPrice
  });
  const itemBResult = calculateSwapValue({
    category: itemBCategory,
    brand: "Item B",
    brandTier: itemBBrandTier,
    condition: itemBCondition,
    originalPrice: itemBPrice
  });
  const comparison = evaluateTradeFairness(itemAResult.estimatedSwapValue, itemBResult.estimatedSwapValue);
  return <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {
    /* Header Banner */
  }
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Calculator className="w-4 h-4" />
            <span>Algorithmic Barter Equity</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white mb-2">
            Clothing Swap Value & Fair Trade Calculator
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
            Eliminate awkward price negotiations. Our non-monetary valuation model analyzes brand retention, 
            garment wear condition, category durability, and textile quality to provide equitable swap values.
          </p>
        </div>
      </div>

      {
    /* Mode Switcher Buttons */
  }
      <div className="flex items-center justify-center">
        <div className="p-1 bg-stone-200/80 rounded-xl inline-flex gap-1">
          <button
    onClick={() => setActiveMode("compare")}
    className={`px-5 py-2 rounded-lg text-xs font-bold transition ${activeMode === "compare" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600 hover:text-stone-900"}`}
  >
            Side-by-Side Trade Balance Matcher
          </button>
          <button
    onClick={() => setActiveMode("single")}
    className={`px-5 py-2 rounded-lg text-xs font-bold transition ${activeMode === "single" ? "bg-white text-stone-900 shadow-xs" : "text-stone-600 hover:text-stone-900"}`}
  >
            Single Garment Valuation
          </button>
        </div>
      </div>

      {
    /* Mode 1: Side by Side Trade Balance Matcher */
  }
      {activeMode === "compare" && <div className="space-y-8">
          
          {
    /* Main 2-item comparison board */
  }
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {
    /* Item A (Your Garment) */
  }
            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Item A (Your Offering)
                </span>
                <span className="text-lg font-bold text-emerald-700">
                  ${itemAResult.estimatedSwapValue} Credits
                </span>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Category</label>
                <select
    value={itemACategory}
    onChange={(e) => setItemACategory(e.target.value)}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                  {Object.keys(CATEGORY_MULTIPLIERS).map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Brand Quality Tier</label>
                <select
    value={itemABrandTier}
    onChange={(e) => setItemABrandTier(e.target.value)}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                  {Object.keys(BRAND_TIER_WEIGHTS).map((tier) => <option key={tier} value={tier}>{tier}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Condition</label>
                <select
    value={itemACondition}
    onChange={(e) => setItemACondition(e.target.value)}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                  {Object.keys(CONDITION_WEIGHTS).map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 mb-1">
                  <span>Original Retail Reference</span>
                  <span className="font-bold">${itemAPrice}</span>
                </div>
                <input
    type="range"
    min="20"
    max="800"
    step="10"
    value={itemAPrice}
    onChange={(e) => setItemAPrice(Number(e.target.value))}
    className="w-full accent-emerald-600 cursor-pointer"
  />
              </div>

              <div className="text-[11px] text-stone-500 pt-2 border-t border-stone-100">
                Retention: <strong>{itemAResult.retailRetentionPercent}%</strong> of retail purchase price.
              </div>
            </div>

            {
    /* Item B (Target / Partner Garment) */
  }
            <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Item B (Their Garment)
                </span>
                <span className="text-lg font-bold text-stone-800">
                  ${itemBResult.estimatedSwapValue} Credits
                </span>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Category</label>
                <select
    value={itemBCategory}
    onChange={(e) => setItemBCategory(e.target.value)}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                  {Object.keys(CATEGORY_MULTIPLIERS).map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Brand Quality Tier</label>
                <select
    value={itemBBrandTier}
    onChange={(e) => setItemBBrandTier(e.target.value)}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                  {Object.keys(BRAND_TIER_WEIGHTS).map((tier) => <option key={tier} value={tier}>{tier}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Condition</label>
                <select
    value={itemBCondition}
    onChange={(e) => setItemBCondition(e.target.value)}
    className="w-full p-2 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                  {Object.keys(CONDITION_WEIGHTS).map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium text-stone-700 mb-1">
                  <span>Original Retail Reference</span>
                  <span className="font-bold">${itemBPrice}</span>
                </div>
                <input
    type="range"
    min="20"
    max="800"
    step="10"
    value={itemBPrice}
    onChange={(e) => setItemBPrice(Number(e.target.value))}
    className="w-full accent-stone-700 cursor-pointer"
  />
              </div>

              <div className="text-[11px] text-stone-500 pt-2 border-t border-stone-100">
                Retention: <strong>{itemBResult.retailRetentionPercent}%</strong> of retail purchase price.
              </div>
            </div>

          </div>

          {
    /* Trade Equity Result Card */
  }
          <div className="bg-stone-900 text-stone-100 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Trade Equity Analysis
                </div>
                <h3 className="font-editorial text-xl font-bold text-white mt-0.5">
                  {comparison.statusLabel}
                </h3>
              </div>

              <div className="text-right">
                <span className="text-xs text-stone-400 block">Fairness Index</span>
                <span className="text-2xl font-bold text-emerald-400">{comparison.fairnessIndex}%</span>
              </div>
            </div>

            {
    /* Visual equity bar */
  }
            <div className="w-full h-3 bg-stone-800 rounded-full overflow-hidden">
              <div
    className={`h-full transition-all duration-300 ${comparison.status === "fair" ? "bg-emerald-500" : comparison.status === "requester_generous" ? "bg-blue-500" : "bg-amber-500"}`}
    style={{ width: `${Math.min(100, comparison.fairnessIndex)}%` }}
  />
            </div>

            <div className="p-3.5 bg-stone-800/80 rounded-xl border border-stone-700/80 flex items-start gap-3 text-xs">
              <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">Barter Advice: </span>
                <span className="text-stone-300">{comparison.advice}</span>
              </div>
            </div>
          </div>

        </div>}

      {
    /* Mode 2: Single Garment Valuation Breakdown */
  }
      {activeMode === "single" && <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="max-w-xl">
            <h3 className="font-editorial text-xl font-bold text-stone-900">
              Single Garment Valuation Model
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Adjust any attribute below to see how our circular economy algorithm weights clothing value.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
              <select
    value={singleCategory}
    onChange={(e) => setSingleCategory(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                {Object.keys(CATEGORY_MULTIPLIERS).map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Brand Quality Tier</label>
              <select
    value={singleBrandTier}
    onChange={(e) => setSingleBrandTier(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                {Object.keys(BRAND_TIER_WEIGHTS).map((tier) => <option key={tier} value={tier}>{tier}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Condition</label>
              <select
    value={singleCondition}
    onChange={(e) => setSingleCondition(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  >
                {Object.keys(CONDITION_WEIGHTS).map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Original Price ($)</label>
              <input
    type="number"
    min="10"
    max="2000"
    value={singlePrice}
    onChange={(e) => setSinglePrice(Number(e.target.value))}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Fabric / Material</label>
              <input
    type="text"
    value={singleMaterial}
    onChange={(e) => setSingleMaterial(e.target.value)}
    placeholder="e.g., 100% Wool, Cashmere, Cotton"
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-lg text-xs"
  />
            </div>

            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-stone-700">
                <input
    type="checkbox"
    checked={singleIsVintage}
    onChange={(e) => setSingleIsVintage(e.target.checked)}
    className="rounded text-emerald-700 focus:ring-emerald-700"
  />
                <span>Rare Vintage / Archival Bonus (+10%)</span>
              </label>
            </div>
          </div>

          {
    /* Single Item Valuation Output */
  }
          <div className="p-6 bg-stone-900 text-stone-100 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-emerald-400">
                Evaluated Swap Barter Credit
              </span>
              <div className="text-3xl font-bold text-white mt-1">
                ${singleResult.estimatedSwapValue} Swap Credits
              </div>
              <p className="text-xs text-stone-300 mt-1">
                {singleResult.retailRetentionPercent}% of ${singlePrice} retail · {singleResult.explanation}
              </p>
            </div>

            <div className="bg-stone-800 p-4 rounded-xl text-xs space-y-1 text-stone-300">
              <div className="font-semibold text-white mb-1">Formula Factors:</div>
              <div>Brand Tier Weight: {(singleResult.factors.brandMultiplier * 100).toFixed(0)}%</div>
              <div>Condition Weight: {(singleResult.factors.conditionMultiplier * 100).toFixed(0)}%</div>
              <div>Category Factor: {(singleResult.factors.categoryWeight * 100).toFixed(0)}%</div>
            </div>
          </div>
        </div>}

      {
    /* Environmental Savings Simulator */
  }
      <div className="bg-emerald-950 text-emerald-100 rounded-3xl p-6 sm:p-8 border border-emerald-900 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Leaf className="w-4 h-4" />
              <span>Textile Circularity Simulator</span>
            </div>
            <h3 className="font-editorial text-xl font-bold text-white">
              Environmental Impact Calculator
            </h3>
            <p className="text-xs text-emerald-300/80 mt-0.5">
              See the collective planet savings generated by swapping instead of purchasing newly manufactured clothing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-emerald-200">Garments Swapped:</span>
            <input
    type="number"
    min="1"
    max="50"
    value={swapGarmentCount}
    onChange={(e) => setSwapGarmentCount(Math.max(1, Number(e.target.value)))}
    className="w-16 p-2 bg-emerald-900 border border-emerald-800 rounded-lg text-white text-center font-bold text-sm"
  />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-emerald-900/60 p-4 rounded-2xl border border-emerald-800/60 text-center">
            <div className="text-2xl font-bold text-white">{eco.co2Kg} kg</div>
            <div className="text-xs text-emerald-300 mt-1">CO₂ Emissions Prevented</div>
          </div>
          <div className="bg-emerald-900/60 p-4 rounded-2xl border border-emerald-800/60 text-center">
            <div className="text-2xl font-bold text-white">{eco.waterLiters.toLocaleString()} L</div>
            <div className="text-xs text-emerald-300 mt-1">Freshwater Conserved</div>
          </div>
          <div className="bg-emerald-900/60 p-4 rounded-2xl border border-emerald-800/60 text-center">
            <div className="text-2xl font-bold text-white">{eco.wasteKg} kg</div>
            <div className="text-xs text-emerald-300 mt-1">Textiles Diverted from Landfill</div>
          </div>
          <div className="bg-emerald-900/60 p-4 rounded-2xl border border-emerald-800/60 text-center">
            <div className="text-2xl font-bold text-white">{eco.treesEquivalent}</div>
            <div className="text-xs text-emerald-300 mt-1">Annual Tree Equivalents</div>
          </div>
        </div>
      </div>

    </div>;
};
export {
  CalculatorPage
};
