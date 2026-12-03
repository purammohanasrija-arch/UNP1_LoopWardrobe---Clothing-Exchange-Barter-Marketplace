import { ArrowLeftRight, Leaf, Shield } from "lucide-react";
import { useApp } from "../context/AppContext";
const Footer = () => {
  const { setCurrentPage } = useApp();
  return <footer className="bg-stone-900 border-t border-stone-800 text-stone-400 text-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {
    /* Brand & mission */
  }
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <ArrowLeftRight className="w-4 h-4" />
              </div>
              <span className="font-editorial text-lg font-bold text-stone-100">
                LoopWardrobe
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              A community clothing barter ecosystem replacing fast-fashion waste with zero-cash pre-loved swaps, fair trade value algorithms, and local community hubs.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <Leaf className="w-3.5 h-3.5" />
              <span>100% Non-Monetary Clothing Exchange</span>
            </div>
          </div>

          {
    /* How swapping works */
  }
          <div>
            <h4 className="text-xs font-semibold text-stone-200 uppercase tracking-wider mb-3">
              Barter Mechanics
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentPage("browse")} className="hover:text-stone-200 transition">
                  Browse Wardrobes
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage("calculator")} className="hover:text-stone-200 transition">
                  Swap Value Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage("add-item")} className="hover:text-stone-200 transition">
                  List Your Unused Clothes
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage("browse")} className="hover:text-stone-200 transition">
                  Local NYC Meetup Hubs
                </button>
              </li>
            </ul>
          </div>

          {
    /* Sustainability Standards */
  }
          <div>
            <h4 className="text-xs font-semibold text-stone-200 uppercase tracking-wider mb-3">
              Trust & Quality
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-stone-500" />
                <span>Condition Verification Guidelines</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-stone-500" />
                <span>Fair Trade Balance Multipliers</span>
              </li>
              <li>
                <button onClick={() => setCurrentPage("admin")} className="hover:text-stone-200 transition">
                  Dispute Resolution Center
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage("prd")} className="hover:text-stone-200 transition">
                  Project PRD & Technical Architecture
                </button>
              </li>
            </ul>
          </div>

          {
    /* Environmental metrics */
  }
          <div className="bg-stone-800/60 p-4 rounded-xl border border-stone-800 space-y-3">
            <h4 className="text-xs font-semibold text-stone-200 uppercase tracking-wider flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              Textile Waste Impact
            </h4>
            <p className="text-[11px] text-stone-400 leading-normal">
              Extending the life of a garment by just 9 months reduces its carbon, water, and waste footprints by ~20-30% (WRAP UK Sustainable Clothing Action Plan).
            </p>
            <div className="pt-1 border-t border-stone-700/60 text-[10px] text-stone-400 flex items-center justify-between">
              <span>Average swap saves:</span>
              <span className="font-semibold text-emerald-400">8.5 kg CO₂ / 2.7k L water</span>
            </div>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500">
          <p>© 2026 LoopWardrobe · Sustainable Barter Economy Project</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <span>Built for Sustainable Fashion & Clothing Circulation</span>
          </div>
        </div>
      </div>
    </footer>;
};
export {
  Footer
};
