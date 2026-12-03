import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Upload,
  Calculator,
  Tag,
  Image as ImageIcon,
  AlertCircle
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { calculateSwapValue } from "../utils/calculator";
const PHOTO_PRESETS = [
  { label: "Wool Coat / Outerwear", url: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80" },
  { label: "Technical Shell Jacket", url: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80" },
  { label: "Chunky Rib Knit Cardigan", url: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80" },
  { label: "Cashmere / Yak Turtleneck", url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80" },
  { label: "Raw Selvedge Denim", url: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80" },
  { label: "Pleated Wide Trousers", url: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80" },
  { label: "Silk Midi Dress", url: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80" },
  { label: "Floral Heirloom Dress", url: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80" },
  { label: "Pleated Corduroy Skirt", url: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80" },
  { label: "Tailored Plaid Trousers", url: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80" },
  { label: "Heritage Workwear Jacket", url: "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80" },
  { label: "Tailored Houndstooth Blazer", url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80" },
  { label: "Linen Button-Down Shirt", url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80" },
  { label: "Vintage Leather Biker Jacket", url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80" }
];
const AddItemPage = () => {
  const {
    currentUser,
    currentPage,
    editingItemId,
    items,
    addItem,
    updateItem,
    setCurrentPage,
    navigateToItem
  } = useApp();
  const isEditMode = currentPage === "edit-item" && Boolean(editingItemId);
  const existingItem = isEditMode ? items.find((i) => i.id === editingItemId) : void 0;
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Jackets & Coats");
  const [subcategory, setSubcategory] = useState("Outerwear");
  const [brand, setBrand] = useState("Patagonia");
  const [brandTier, setBrandTier] = useState("Sustainable/Heritage");
  const [size, setSize] = useState("M");
  const [condition, setCondition] = useState("Like New");
  const [color, setColor] = useState("Forest Olive");
  const [material, setMaterial] = useState("100% Recycled Wool");
  const [originalPrice, setOriginalPrice] = useState(180);
  const [uploadedImageDataUrl, setUploadedImageDataUrl] = useState("");
  const [customImageUrl, setCustomImageUrl] = useState("");
  const [selectedPresetImage, setSelectedPresetImage] = useState(PHOTO_PRESETS[0].url);
  const [description, setDescription] = useState("");
  const [exchangePreference, setExchangePreference] = useState("Both");
  const [tagsInput, setTagsInput] = useState("sustainable, winter, warm, heritage");
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    if (existingItem) {
      setTitle(existingItem.title);
      setCategory(existingItem.category);
      setSubcategory(existingItem.subcategory);
      setBrand(existingItem.brand);
      setBrandTier(existingItem.brandTier);
      setSize(existingItem.size);
      setCondition(existingItem.condition);
      setColor(existingItem.color);
      setMaterial(existingItem.material);
      setOriginalPrice(existingItem.originalPrice);
      const primaryImg = existingItem.images[0] || PHOTO_PRESETS[0].url;
      if (primaryImg.startsWith("data:image/")) {
        setUploadedImageDataUrl(primaryImg);
        setCustomImageUrl("");
      } else if (PHOTO_PRESETS.some((p) => p.url === primaryImg)) {
        setSelectedPresetImage(primaryImg);
        setCustomImageUrl("");
        setUploadedImageDataUrl("");
      } else {
        setCustomImageUrl(primaryImg);
        setUploadedImageDataUrl("");
      }
      setDescription(existingItem.description);
      setExchangePreference(existingItem.exchangePreference);
      setTagsInput(existingItem.tags.join(", "));
    }
  }, [existingItem]);
  if (!currentUser) {
    return <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="font-editorial text-2xl font-bold text-stone-900">
          Sign In Required to List Garments
        </h2>
        <p className="text-xs text-stone-500">
          Create a swapper account or sign in to publish and manage clothing in your wardrobe.
        </p>
        <button
      onClick={() => setCurrentPage("login")}
      className="px-5 py-2.5 bg-emerald-700 text-white rounded-xl text-xs font-semibold hover:bg-emerald-600 transition"
    >
          Go to Sign In
        </button>
      </div>;
  }
  const valResult = calculateSwapValue({
    category,
    brand,
    brandTier,
    condition,
    originalPrice: Number(originalPrice) || 100,
    material
  });
  const handleFileUpload = (e) => {
    setFormError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setFormError("Please upload a PNG, JPEG, or WebP garment photo.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setFormError("Uploaded garment photo must be smaller than 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedImageDataUrl(reader.result);
        setCustomImageUrl("");
      }
    };
    reader.onerror = () => {
      setFormError("Failed to read selected photo file.");
    };
    reader.readAsDataURL(file);
  };
  const activePreviewImage = uploadedImageDataUrl || customImageUrl.trim() || selectedPresetImage;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);
    if (title.trim().length < 3) {
      setFormError("Please enter a descriptive garment title (at least 3 characters).");
      return;
    }
    const finalImage = activePreviewImage;
    const tags = tagsInput.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);
    setSubmitting(true);
    try {
      if (isEditMode && existingItem) {
        const updated = await updateItem(existingItem.id, {
          title: title.trim(),
          category,
          subcategory: subcategory.trim() || category,
          brand: brand.trim(),
          brandTier,
          size,
          condition,
          color: color.trim(),
          material: material.trim(),
          originalPrice: Number(originalPrice) || 100,
          estimatedValue: valResult.estimatedSwapValue,
          images: [finalImage, ...existingItem.images.slice(1)],
          description: description.trim() || "No additional description provided.",
          exchangePreference,
          tags
        });
        navigateToItem(updated.id);
      } else {
        const newItem = await addItem({
          title: title.trim(),
          category,
          subcategory: subcategory.trim() || category,
          brand: brand.trim(),
          brandTier,
          size,
          condition,
          color: color.trim(),
          material: material.trim(),
          originalPrice: Number(originalPrice) || 100,
          estimatedValue: valResult.estimatedSwapValue,
          images: [finalImage],
          description: description.trim() || "No additional description provided.",
          exchangePreference,
          tags
        });
        navigateToItem(newItem.id);
      }
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to save garment listing.");
    } finally {
      setSubmitting(false);
    }
  };
  return <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
    onClick={() => setCurrentPage(isEditMode ? "dashboard" : "browse")}
    className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950 transition mb-6"
  >
        <ArrowLeft className="w-4 h-4" />
        <span>{isEditMode ? "Back to My Wardrobe" : "Back to Browse"}</span>
      </button>

      <div className="mb-8">
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-900">
          {isEditMode ? "Edit Clothing Listing" : "List a Garment for Exchange"}
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          {isEditMode ? "Update sizing, condition details, or garment photography. Swap credit value recalculates automatically." : "Give pre-loved clothes a second life. Our barter value calculator computes fair swap credits in real-time."}
        </p>
      </div>

      {formError && <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{formError}</span>
        </div>}

      <form onSubmit={handleSubmit} className="space-y-8">
        {
    /* Step 1: Core Garment Details */
  }
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-800 flex items-center gap-2">
            <Tag className="w-4 h-4 text-emerald-700" />
            <span>1. Garment Title & Category</span>
          </h2>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Garment Title *
            </label>
            <input
    type="text"
    placeholder="e.g. Vintage Chore Jacket in Washed Duck Canvas"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700"
    required
  />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
              <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800"
  >
                <option value="Jackets & Coats">Jackets & Coats</option>
                <option value="Knitwear & Sweaters">Knitwear & Sweaters</option>
                <option value="Dresses & Jumpsuits">Dresses & Jumpsuits</option>
                <option value="Denim & Pants">Denim & Pants</option>
                <option value="Tops & Shirts">Tops & Shirts</option>
                <option value="Skirts & Shorts">Skirts & Shorts</option>
                <option value="Suits & Tailoring">Suits & Tailoring</option>
                <option value="Vintage & Archival">Vintage & Archival</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Brand Name</label>
              <input
    type="text"
    value={brand}
    onChange={(e) => setBrand(e.target.value)}
    placeholder="e.g., Patagonia, Levi's, COS"
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800"
  />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Brand Tier</label>
              <select
    value={brandTier}
    onChange={(e) => setBrandTier(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800"
  >
                <option value="Sustainable/Heritage">Sustainable & Heritage (High Durability)</option>
                <option value="Contemporary">Contemporary Premium (Mid-tier)</option>
                <option value="Luxury/Designer">Luxury / Archival Designer</option>
                <option value="Fast Fashion">Fast Fashion (Lower Retention)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Size</label>
              <input
    type="text"
    value={size}
    onChange={(e) => setSize(e.target.value)}
    placeholder="e.g., S, M, L, 32/30, US 8"
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800"
  />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Condition</label>
              <select
    value={condition}
    onChange={(e) => setCondition(e.target.value)}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800"
  >
                <option value="Brand New (Tags)">Brand New (Tags attached)</option>
                <option value="Like New">Like New (Worn 1-2 times, spotless)</option>
                <option value="Gently Used">Gently Used (Normal light wear)</option>
                <option value="Well-Loved Vintage">Well-Loved Vintage (Character/patina)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Color</label>
              <input
    type="text"
    value={color}
    onChange={(e) => setColor(e.target.value)}
    placeholder="e.g., Indigo Navy, Oatmeal"
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800"
  />
            </div>
          </div>
        </div>

        {
    /* Step 2: Swap Value Valuation Live Preview */
  }
        <div className="bg-stone-900 text-stone-100 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              <span>2. Swap Value Valuation Calculator</span>
            </h2>
            <span className="text-[11px] text-stone-400">Automated Barter Equity</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">
                Original Retail Reference ($ USD)
              </label>
              <input
    type="number"
    min="10"
    max="3000"
    value={originalPrice}
    onChange={(e) => setOriginalPrice(Number(e.target.value))}
    className="w-full p-2.5 bg-stone-800 border border-stone-700 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
  />
              <span className="text-[11px] text-stone-400 mt-1 block">
                Approximate original price when purchased brand new.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1">
                Material / Fabric Composition
              </label>
              <input
    type="text"
    value={material}
    onChange={(e) => setMaterial(e.target.value)}
    placeholder="e.g., 100% Wool, Raw Denim, Silk"
    className="w-full p-2.5 bg-stone-800 border border-stone-700 rounded-xl text-white text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
  />
              <span className="text-[11px] text-stone-400 mt-1 block">
                Natural & heritage fabrics receive a durability value boost.
              </span>
            </div>
          </div>

          <div className="p-4 bg-stone-800/80 rounded-xl border border-stone-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-[11px] text-stone-400 uppercase font-semibold">
                Calculated Barter Value:
              </div>
              <div className="text-2xl font-bold text-emerald-400">
                ${valResult.estimatedSwapValue} Swap Credits
              </div>
              <div className="text-xs text-stone-300 mt-0.5">
                {valResult.retailRetentionPercent}% retention · {valResult.explanation}
              </div>
            </div>

            <div className="text-right text-xs text-stone-400 max-w-xs">
              This credit value will guide fair barter suggestions when other users send you trade
              proposals.
            </div>
          </div>
        </div>

        {
    /* Step 3: Photos upload & selection */
  }
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-800 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-emerald-700" />
            <span>3. Garment Photography</span>
          </h2>

          {
    /* Local photo upload + preview */
  }
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-stone-50 p-4 rounded-xl border border-stone-200">
            <div className="sm:col-span-3">
              <img
    src={activePreviewImage}
    alt="Selected garment preview"
    className="w-full aspect-4/5 rounded-xl object-cover ring-1 ring-stone-200 bg-white"
  />
            </div>
            <div className="sm:col-span-9 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Upload Garment Photo from Device (PNG, JPEG, WebP up to 2MB)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-lg text-xs font-semibold cursor-pointer hover:bg-stone-800 transition">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Choose Photo File</span>
                    <input
    type="file"
    accept="image/png,image/jpeg,image/webp"
    onChange={handleFileUpload}
    className="hidden"
  />
                  </label>
                  {uploadedImageDataUrl && <button
    type="button"
    onClick={() => setUploadedImageDataUrl("")}
    className="text-xs text-stone-500 hover:text-stone-900 underline"
  >
                      Remove uploaded file
                    </button>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Or Paste Photo URL (HTTPS):
                </label>
                <input
    type="url"
    placeholder="https://images.unsplash.com/photo-..."
    value={customImageUrl}
    onChange={(e) => {
      setCustomImageUrl(e.target.value);
      setUploadedImageDataUrl("");
    }}
    className="w-full p-2.5 bg-white border border-stone-200 rounded-xl text-xs text-stone-800"
  />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-stone-700">
              Or Select Curated Fashion Photography Preset:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {PHOTO_PRESETS.map((p, idx) => <div
    key={idx}
    onClick={() => {
      setSelectedPresetImage(p.url);
      setCustomImageUrl("");
      setUploadedImageDataUrl("");
    }}
    className={`cursor-pointer rounded-xl overflow-hidden border-2 transition ${selectedPresetImage === p.url && !customImageUrl && !uploadedImageDataUrl ? "border-emerald-700 ring-2 ring-emerald-600/30" : "border-stone-200 opacity-80 hover:opacity-100"}`}
  >
                  <img src={p.url} alt="" className="w-full h-24 object-cover" />
                  <div className="p-2 text-[11px] font-medium text-stone-800 truncate bg-stone-50">
                    {p.label}
                  </div>
                </div>)}
            </div>
          </div>
        </div>

        {
    /* Step 4: Description & Barter Logistics */
  }
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-800">
            4. Description, Wishlist & Delivery
          </h2>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Description & What You Want in Exchange
            </label>
            <textarea
    rows={3}
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    placeholder="Describe fit, measurements, any unique details, and what styles or sizes you are hoping to swap for..."
    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700"
  />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Exchange Delivery Preference
              </label>
              <select
    value={exchangePreference}
    onChange={(e) => setExchangePreference(
      e.target.value
    )}
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800"
  >
                <option value="Both">Both (Local Meetup or Courier)</option>
                <option value="Local Meetup">Local Meetup Only (NYC)</option>
                <option value="Courier Shipping">Courier Shipping Only</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Keywords & Tags (comma separated)
              </label>
              <input
    type="text"
    value={tagsInput}
    onChange={(e) => setTagsInput(e.target.value)}
    placeholder="e.g. wool, vintage, minimalist, warm"
    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800"
  />
            </div>
          </div>
        </div>

        {
    /* Form Action Buttons */
  }
        <div className="flex items-center justify-end gap-3 pt-4">
          <button
    type="button"
    onClick={() => setCurrentPage(isEditMode ? "dashboard" : "browse")}
    className="px-5 py-2.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50"
  >
            Cancel
          </button>
          <button
    type="submit"
    disabled={submitting}
    className="px-6 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-600 disabled:opacity-50 transition shadow-sm"
  >
            {submitting ? "Saving..." : isEditMode ? "Save Listing Changes" : "Publish Clothing Listing"}
          </button>
        </div>
      </form>
    </div>;
};
export {
  AddItemPage
};
