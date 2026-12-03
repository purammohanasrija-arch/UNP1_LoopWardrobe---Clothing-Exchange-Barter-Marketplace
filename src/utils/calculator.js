const BRAND_TIER_WEIGHTS = {
  "Fast Fashion": { min: 0.25, max: 0.35, label: "Fast Fashion (High Depreciation)" },
  "Contemporary": { min: 0.45, max: 0.58, label: "Contemporary Premium (Moderate Retention)" },
  "Sustainable/Heritage": { min: 0.6, max: 0.75, label: "Sustainable & Heritage (High Durability Value)" },
  "Luxury/Designer": { min: 0.65, max: 0.85, label: "Luxury & Designer (Archival Retention)" }
};
const CONDITION_WEIGHTS = {
  "Brand New (Tags)": { factor: 1, label: "Brand New (100% base retention)" },
  "Like New": { factor: 0.85, label: "Worn 1-2 times, spotless (85%)" },
  "Gently Used": { factor: 0.7, label: "Light wear, clean seams (70%)" },
  "Well-Loved Vintage": { factor: 0.6, label: "Authentic patina, character (60% + vintage factor)" }
};
const CATEGORY_MULTIPLIERS = {
  "Jackets & Coats": 1.15,
  "Knitwear & Sweaters": 1.05,
  "Dresses & Jumpsuits": 1,
  "Denim & Pants": 1.05,
  "Tops & Shirts": 0.9,
  "Skirts & Shorts": 0.95,
  "Suits & Tailoring": 1.1,
  "Vintage & Archival": 1.2
};
function calculateSwapValue(input) {
  const brandTierInfo = BRAND_TIER_WEIGHTS[input.brandTier] || BRAND_TIER_WEIGHTS["Contemporary"];
  const avgBrandMult = (brandTierInfo.min + brandTierInfo.max) / 2;
  const condInfo = CONDITION_WEIGHTS[input.condition] || CONDITION_WEIGHTS["Gently Used"];
  const condMult = condInfo.factor;
  const catMult = CATEGORY_MULTIPLIERS[input.category] || 1;
  let matBonus = 1;
  if (input.material) {
    const mat = input.material.toLowerCase();
    if (mat.includes("cashmere") || mat.includes("silk") || mat.includes("leather")) {
      matBonus = 1.15;
    } else if (mat.includes("wool") || mat.includes("linen") || mat.includes("organic cotton") || mat.includes("selvedge")) {
      matBonus = 1.1;
    }
  }
  if (input.isVintage || input.category === "Vintage & Archival") {
    matBonus *= 1.1;
  }
  const rawValue = input.originalPrice * avgBrandMult * condMult * catMult * matBonus;
  const estimatedSwapValue = Math.max(8, Math.round(rawValue));
  const retention = Math.min(100, Math.round(estimatedSwapValue / Math.max(1, input.originalPrice) * 100));
  let explanation = `${input.brandTier} baseline with ${input.condition} condition.`;
  if (matBonus > 1) {
    explanation += " Elevated by premium/natural materials.";
  }
  return {
    estimatedSwapValue,
    retailRetentionPercent: retention,
    factors: {
      brandMultiplier: avgBrandMult,
      conditionMultiplier: condMult,
      categoryWeight: catMult,
      materialBonus: matBonus
    },
    explanation
  };
}
function evaluateTradeFairness(offeredTotalValue, requestedValue) {
  const diff = offeredTotalValue - requestedValue;
  const maxVal = Math.max(offeredTotalValue, requestedValue, 1);
  const ratio = Math.abs(diff) / maxVal;
  let fairnessIndex = Math.max(0, Math.round((1 - ratio) * 100));
  if (Math.abs(diff) <= 12 || ratio <= 0.15) {
    return {
      fairnessIndex: Math.max(85, fairnessIndex),
      differenceValue: diff,
      status: "fair",
      statusLabel: "Balanced & Fair Barter",
      advice: "Both items represent closely matched swap credit value. Ideal trade setup!"
    };
  } else if (diff > 12) {
    return {
      fairnessIndex,
      differenceValue: diff,
      status: "requester_generous",
      statusLabel: "Generous Offer (Favors Receiver)",
      advice: `You are offering ~$${diff} more in swap value. Great for securing a quick trade!`
    };
  } else {
    return {
      fairnessIndex,
      differenceValue: diff,
      status: "receiver_favored",
      statusLabel: "Value Gap (Favors You)",
      advice: `Your offer is ~$${Math.abs(diff)} below requested item. Consider adding a small accessory or scarf to balance.`
    };
  }
}
const IMPACT_PER_GARMENT = {
  co2Kg: 8.5,
  // kg of CO2 equivalent diverted
  waterLiters: 2700,
  // liters of freshwater saved
  wasteGrams: 650
  // grams of textile kept from incinerator/landfill
};
function calculateEnvironmentalImpact(itemCount) {
  return {
    co2Kg: +(itemCount * IMPACT_PER_GARMENT.co2Kg).toFixed(1),
    waterLiters: Math.round(itemCount * IMPACT_PER_GARMENT.waterLiters),
    wasteKg: +(itemCount * IMPACT_PER_GARMENT.wasteGrams / 1e3).toFixed(1),
    treesEquivalent: +(itemCount * IMPACT_PER_GARMENT.co2Kg / 22).toFixed(1)
    // 1 tree absorbs ~22kg/year
  };
}
export {
  BRAND_TIER_WEIGHTS,
  CATEGORY_MULTIPLIERS,
  CONDITION_WEIGHTS,
  IMPACT_PER_GARMENT,
  calculateEnvironmentalImpact,
  calculateSwapValue,
  evaluateTradeFairness
};
