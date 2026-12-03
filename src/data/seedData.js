const SEED_USERS = [
  {
    id: "user-1",
    name: "Mia Tanaka",
    username: "@mia_minimal",
    email: "mia@loopwardrobe.org",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    bio: "Archival knitwear & minimalist staples lover. Passionate about zero-waste circular wardrobes in NYC.",
    location: "Brooklyn, NY",
    neighborhood: "Greenpoint",
    lat: 40.7282,
    lng: -73.9538,
    rating: 4.95,
    totalSwaps: 18,
    memberSince: "March 2024",
    responseTime: "< 1 hour",
    badges: ["Verified Swapper", "Knitwear Connoisseur", "Zero-Waste Champion"],
    ecoImpact: {
      co2SavedKg: 153,
      waterSavedLiters: 48600,
      itemsCirculated: 18
    }
  },
  {
    id: "user-2",
    name: "Alex Chen",
    username: "@alex_chorecoat",
    email: "alex@loopwardrobe.org",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    bio: "Vintage workwear, selvedge denim & outdoor utilitarian pieces. Prefer local bike meetups in Lower Manhattan.",
    location: "New York, NY",
    neighborhood: "Lower East Side",
    lat: 40.718,
    lng: -73.988,
    rating: 4.88,
    totalSwaps: 14,
    memberSince: "January 2024",
    responseTime: "< 2 hours",
    badges: ["Vintage Hunter", "Prompt Shipper", "Top Rated"],
    ecoImpact: {
      co2SavedKg: 119,
      waterSavedLiters: 37800,
      itemsCirculated: 14
    }
  },
  {
    id: "user-3",
    name: "Sarah Jenkins",
    username: "@sarah_vintagefinds",
    email: "sarah@loopwardrobe.org",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    bio: "Collecting 70s-90s silk blouses, wool trench coats and tailored pleated skirts. Size S/M.",
    location: "Queens, NY",
    neighborhood: "Astoria",
    lat: 40.7644,
    lng: -73.9235,
    rating: 5,
    totalSwaps: 22,
    memberSince: "November 2023",
    responseTime: "< 30 mins",
    badges: ["Community Ambassador", "Super Swapper", "Fabric Scholar"],
    ecoImpact: {
      co2SavedKg: 187,
      waterSavedLiters: 59400,
      itemsCirculated: 22
    }
  },
  {
    id: "user-admin",
    name: "Elena Rostova (Admin)",
    username: "@elena_admin",
    email: "elena@loopwardrobe.org",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    bio: "Platform Lead & Circular Economy Specialist. Moderating swaps, resolving condition disputes, maintaining trust.",
    location: "New York, NY",
    neighborhood: "SoHo",
    lat: 40.7233,
    lng: -74.003,
    rating: 5,
    totalSwaps: 35,
    memberSince: "September 2023",
    responseTime: "Instant",
    badges: ["Loop Moderator", "Trust & Safety", "Sustainability Staff"],
    isAdmin: true,
    ecoImpact: {
      co2SavedKg: 297.5,
      waterSavedLiters: 94500,
      itemsCirculated: 35
    }
  }
];
const SEED_ITEMS = [
  {
    id: "item-1",
    title: "Patagonia Retro-X Deep Pile Fleece Jacket",
    category: "Jackets & Coats",
    subcategory: "Fleece Outerwear",
    brand: "Patagonia",
    brandTier: "Sustainable/Heritage",
    size: "M",
    condition: "Like New",
    color: "Natural Oatmeal / Navy",
    material: "100% Recycled Polyester Sherpa",
    originalPrice: 229,
    estimatedValue: 135,
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Iconic windproof retro fleece. Only worn on two weekend cabin trips. Pristine elbows, crisp chest pocket, no pilling. Seeking heavy wool chore coat or Carhartt WIP jacket in size M/L.",
    location: {
      city: "New York, NY",
      neighborhood: "Lower East Side",
      lat: 40.718,
      lng: -73.988
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-2",
    createdAt: "2026-10-08T14:20:00Z",
    tags: ["outdoor", "gorpcore", "patagonia", "fleece", "cozy"],
    viewsCount: 142,
    savedCount: 28
  },
  {
    id: "item-2",
    title: "Ganni Heavy Ribbed Wool Knit Cardigan",
    category: "Knitwear & Sweaters",
    subcategory: "Oversized Cardigans",
    brand: "Ganni",
    brandTier: "Contemporary",
    size: "S",
    condition: "Brand New (Tags)",
    color: "Forest Sage Green",
    material: "60% Recycled Wool, 18% Polyamide, 10% Wool, 7% Recycled Polyamide",
    originalPrice: 295,
    estimatedValue: 165,
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Brand new with original tags from Copenhagen. Beautiful tortoise-shell statement buttons, chunky fisherman rib knit. Never worn outdoors. Willing to swap for trench coat or Paloma Wool trousers.",
    location: {
      city: "Brooklyn, NY",
      neighborhood: "Greenpoint",
      lat: 40.7282,
      lng: -73.9538
    },
    exchangePreference: "Local Meetup",
    status: "available",
    userId: "user-1",
    createdAt: "2026-10-09T09:15:00Z",
    tags: ["danish-fashion", "chunky-knit", "scandi", "wool", "ganni"],
    viewsCount: 218,
    savedCount: 45
  },
  {
    id: "item-3",
    title: "Levi's Vintage Clothing 1954 501 Selvedge Raw Denim",
    category: "Denim & Pants",
    subcategory: "Straight Leg Raw Denim",
    brand: "Levi's Made & Crafted",
    brandTier: "Sustainable/Heritage",
    size: "31/32",
    condition: "Like New",
    color: "Indigo Rigid Selvedge",
    material: "100% Cone Mills White Oak Selvedge Cotton",
    originalPrice: 260,
    estimatedValue: 145,
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Authentic 1954 reproduction with zip fly and hidden rivets. Hot soaked once, worn twice indoors. Zero honeycombs or fades started. Incredible heirloom denim waiting for someone who loves raw denim break-in.",
    location: {
      city: "New York, NY",
      neighborhood: "Lower East Side",
      lat: 40.718,
      lng: -73.988
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-2",
    createdAt: "2026-10-07T11:45:00Z",
    tags: ["selvedge", "vintage-levis", "raw-denim", "heritage"],
    viewsCount: 189,
    savedCount: 37
  },
  {
    id: "item-4",
    title: "Archival 1980s Double-Breasted Wool Trench",
    category: "Jackets & Coats",
    subcategory: "Long Overcoat",
    brand: "Aquascutum of London",
    brandTier: "Luxury/Designer",
    size: "M",
    condition: "Well-Loved Vintage",
    color: "Camel Tan",
    material: "100% British Wool Twill with Satin Lining",
    originalPrice: 580,
    estimatedValue: 190,
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Made in England vintage grail. Flawless horn buttons, deep storm flap, belted waist. Gently weathered vintage character with zero moth holes or fabric thinning. Dry cleaned and steam pressed.",
    location: {
      city: "Queens, NY",
      neighborhood: "Astoria",
      lat: 40.7644,
      lng: -73.9235
    },
    exchangePreference: "Local Meetup",
    status: "available",
    userId: "user-3",
    createdAt: "2026-10-05T16:00:00Z",
    tags: ["trench", "vintage", "british-tailoring", "grail"],
    viewsCount: 312,
    savedCount: 64
  },
  {
    id: "item-5",
    title: "Paloma Wool Maya Silk Wrap Midi Dress",
    category: "Dresses & Jumpsuits",
    subcategory: "Silk Midi Dress",
    brand: "Paloma Wool",
    brandTier: "Contemporary",
    size: "S",
    condition: "Like New",
    color: "Terracotta Earth",
    material: "100% Mulberry Silk Habotai",
    originalPrice: 220,
    estimatedValue: 120,
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Made in Spain, iconic silhouette with draped asymmetric hem. Worn once to an art gallery opening. Fluid drape and breathable natural silk. Looking to swap for a structured blazer or tailored trousers.",
    location: {
      city: "Brooklyn, NY",
      neighborhood: "Greenpoint",
      lat: 40.7282,
      lng: -73.9538
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-1",
    createdAt: "2026-10-06T18:30:00Z",
    tags: ["paloma-wool", "pure-silk", "artistic", "midi-dress"],
    viewsCount: 175,
    savedCount: 33
  },
  {
    id: "item-6",
    title: "Carhartt WIP Michigan Chore Coat",
    category: "Jackets & Coats",
    subcategory: "Workwear Jacket",
    brand: "Carhartt WIP",
    brandTier: "Contemporary",
    size: "L",
    condition: "Gently Used",
    color: "Hamilton Brown Duck",
    material: "100% Organic Cotton Dearborn Canvas",
    originalPrice: 198,
    estimatedValue: 110,
    images: [
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Classic corduroy collar and striped blanket lining. Heavyweight 12oz canvas with that slight natural patina that makes workwear look authentic. Fits boxy and relaxed.",
    location: {
      city: "New York, NY",
      neighborhood: "Lower East Side",
      lat: 40.718,
      lng: -73.988
    },
    exchangePreference: "Local Meetup",
    status: "pending_swap",
    userId: "user-2",
    createdAt: "2026-10-04T12:00:00Z",
    tags: ["carhartt", "chore-coat", "workwear", "canvas"],
    viewsCount: 260,
    savedCount: 52
  },
  {
    id: "item-7",
    title: "Toteme Signature Striped Alpaca-Blend Knit",
    category: "Knitwear & Sweaters",
    subcategory: "Crewneck Sweater",
    brand: "Toteme",
    brandTier: "Luxury/Designer",
    size: "M",
    condition: "Like New",
    color: "Ivory / Black Nautical Stripe",
    material: "70% Wool, 30% Baby Alpaca",
    originalPrice: 420,
    estimatedValue: 215,
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The defining Scandinavian minimalist piece. Drop shoulders, wide cuffs, heavyweight yet feather-soft. Looking to swap for a luxury wool coat or Barbour jacket in size M.",
    location: {
      city: "Queens, NY",
      neighborhood: "Astoria",
      lat: 40.7644,
      lng: -73.9235
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-3",
    createdAt: "2026-10-02T15:20:00Z",
    tags: ["toteme", "alpaca", "minimalist", "luxury-knit"],
    viewsCount: 290,
    savedCount: 71
  },
  {
    id: "item-8",
    title: "Toast UK Pleated Corduroy A-Line Midi Skirt",
    category: "Skirts & Shorts",
    subcategory: "Pleated Midi Skirt",
    brand: "Toast UK",
    brandTier: "Sustainable/Heritage",
    size: "UK 10 / US 6",
    condition: "Like New",
    color: "Cinnamon Bark Corduroy",
    material: "100% Organic Heavy Cotton Corduroy with Horn Buttons",
    originalPrice: 220,
    estimatedValue: 125,
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Deep front pleats and fluid A-line drape in rich velvety organic corduroy. Real horn button side fastening and deep slash pockets. Worn twice, fabric is spotless. Seeking knitwear or blazers.",
    location: {
      city: "Brooklyn, NY",
      neighborhood: "Greenpoint",
      lat: 40.7282,
      lng: -73.9538
    },
    exchangePreference: "Local Meetup",
    status: "available",
    userId: "user-1",
    createdAt: "2026-10-07T14:10:00Z",
    tags: ["toast-uk", "corduroy", "midi-skirt", "organic-cotton", "autumn-wear"],
    viewsCount: 165,
    savedCount: 39
  },
  {
    id: "item-9",
    title: "Barbour Classic Beaufort Waxed Jacket",
    category: "Jackets & Coats",
    subcategory: "Waxed Field Jacket",
    brand: "Barbour",
    brandTier: "Sustainable/Heritage",
    size: "38 (M)",
    condition: "Gently Used",
    color: "Olive Sage with Tartan Lining",
    material: "Thornproof Waxed Cotton, Corduroy Collar",
    originalPrice: 415,
    estimatedValue: 185,
    images: [
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Freshly re-waxed last autumn with official Barbour wax. Beautiful brass two-way ring zipper, moleskin handwarmer pockets. Timeless weather-resistant heritage icon.",
    location: {
      city: "New York, NY",
      neighborhood: "SoHo",
      lat: 40.7233,
      lng: -74.003
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-admin",
    createdAt: "2026-10-01T10:00:00Z",
    tags: ["barbour", "wax-jacket", "heritage", "waterproof"],
    viewsCount: 388,
    savedCount: 88
  },
  {
    id: "item-10",
    title: "Reformation Cashmere Oversized Turtleneck",
    category: "Knitwear & Sweaters",
    subcategory: "Turtlenecks",
    brand: "Reformation",
    brandTier: "Contemporary",
    size: "M",
    condition: "Like New",
    color: "Heather Charcoal Grey",
    material: "90% Recycled Cashmere, 10% Virgin Cashmere",
    originalPrice: 248,
    estimatedValue: 125,
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Super plush circular cashmere sweater. Ribbed fold-over turtleneck, side slit hem. Impeccable shape, zero snags. Open to swapping for wool pleated trousers or jackets.",
    location: {
      city: "Queens, NY",
      neighborhood: "Astoria",
      lat: 40.7644,
      lng: -73.9235
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-3",
    createdAt: "2026-10-09T17:40:00Z",
    tags: ["reformation", "cashmere", "sustainable", "cozy"],
    viewsCount: 140,
    savedCount: 31
  },
  {
    id: "item-11",
    title: "COS Relaxed Pleated Wool Trousers",
    category: "Denim & Pants",
    subcategory: "Tailored Trousers",
    brand: "COS",
    brandTier: "Contemporary",
    size: "30 / S",
    condition: "Brand New (Tags)",
    color: "Deep Navy",
    material: "100% Traceable RWS Wool",
    originalPrice: 150,
    estimatedValue: 85,
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Double front pleats, wide relaxed taper cut, adjustable internal waist tabs. Clean architectural cut suited for all seasons. Tags still attached.",
    location: {
      city: "Brooklyn, NY",
      neighborhood: "Greenpoint",
      lat: 40.7282,
      lng: -73.9538
    },
    exchangePreference: "Local Meetup",
    status: "available",
    userId: "user-1",
    createdAt: "2026-10-10T08:00:00Z",
    tags: ["cos", "tailoring", "wool-pants", "minimal"],
    viewsCount: 98,
    savedCount: 19
  },
  {
    id: "item-12",
    title: "St\xFCssy Brushed Mohair Patterned Vest",
    category: "Tops & Shirts",
    subcategory: "Streetwear Vest",
    brand: "St\xFCssy",
    brandTier: "Contemporary",
    size: "L",
    condition: "Like New",
    color: "Mustard Plaid / Black",
    material: "35% Mohair, 35% Wool, 30% Nylon",
    originalPrice: 175,
    estimatedValue: 105,
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Sold out seasonal drop piece. Fuzzy tactile mohair texture with clean rib trim. Worn for one shoot. Looking for vintage chore jackets or raw denim.",
    location: {
      city: "New York, NY",
      neighborhood: "Lower East Side",
      lat: 40.718,
      lng: -73.988
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-2",
    createdAt: "2026-10-09T12:00:00Z",
    tags: ["stussy", "streetwear", "mohair", "vest"],
    viewsCount: 182,
    savedCount: 41
  },
  {
    id: "item-13",
    title: "Arc'teryx Beta LT Gore-Tex Shell Jacket",
    category: "Jackets & Coats",
    subcategory: "Technical Waterproof Shell",
    brand: "Arc'teryx",
    brandTier: "Sustainable/Heritage",
    size: "M",
    condition: "Like New",
    color: "Tatsu Olive Green",
    material: "3-Layer GORE-TEX with WaterTight zippers",
    originalPrice: 450,
    estimatedValue: 275,
    images: [
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Ultimate weatherproof mountain & city shell. StormHood with helmet compatibility, pit zips for ventilation, DWR coating freshly refreshed. Looking to swap for a luxury wool overcoat or Barbour jacket.",
    location: {
      city: "New York, NY",
      neighborhood: "Lower East Side",
      lat: 40.718,
      lng: -73.988
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-2",
    createdAt: "2026-10-10T16:00:00Z",
    tags: ["arcteryx", "gorpcore", "goretex", "waterproof", "outerwear"],
    viewsCount: 310,
    savedCount: 68
  },
  {
    id: "item-14",
    title: "D\xF4en Smocked Heirloom Floral Maxi Dress",
    category: "Dresses & Jumpsuits",
    subcategory: "Floral Maxi Dress",
    brand: "D\xF4en",
    brandTier: "Contemporary",
    size: "S",
    condition: "Like New",
    color: "Meadow Calico / Antique Cream",
    material: "100% Organic Cotton Voile, Mother of Pearl Buttons",
    originalPrice: 298,
    estimatedValue: 155,
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Handcrafted bohemian heirloom piece. Intricate smocking across the bodice, billowing puff sleeves, ruffled hem. Breathable organic cotton voile. Worn once for a garden party.",
    location: {
      city: "Queens, NY",
      neighborhood: "Astoria",
      lat: 40.7644,
      lng: -73.9235
    },
    exchangePreference: "Local Meetup",
    status: "available",
    userId: "user-3",
    createdAt: "2026-10-10T13:20:00Z",
    tags: ["doen", "floral", "maxi-dress", "cottagecore", "organic-cotton"],
    viewsCount: 224,
    savedCount: 51
  },
  {
    id: "item-15",
    title: "Engineered Garments Bedford Heavy Cotton Twill Jacket",
    category: "Suits & Tailoring",
    subcategory: "Workwear Tailored Blazer",
    brand: "Engineered Garments",
    brandTier: "Sustainable/Heritage",
    size: "M",
    condition: "Gently Used",
    color: "Olive Drab Twill",
    material: "100% Heavy American Cotton Twill, Removable Shank Buttons",
    originalPrice: 380,
    estimatedValue: 195,
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Nepenthes NYC iconic tailored work jacket. Peak lapels, four front patch pockets, reinforced shoulder stitching. Unstructured construction that drapes effortlessly over knits and button-downs.",
    location: {
      city: "New York, NY",
      neighborhood: "Lower East Side",
      lat: 40.718,
      lng: -73.988
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-2",
    createdAt: "2026-10-09T15:45:00Z",
    tags: ["engineered-garments", "bedford", "workwear-blazer", "heritage", "made-in-usa"],
    viewsCount: 278,
    savedCount: 59
  },
  {
    id: "item-16",
    title: "Issey Miyake Pleats Please Long Cardigan",
    category: "Knitwear & Sweaters",
    subcategory: "Pleated Duster Cardigan",
    brand: "Pleats Please Issey Miyake",
    brandTier: "Luxury/Designer",
    size: "Free Size (S-L)",
    condition: "Like New",
    color: "Obsidian Black",
    material: "100% Signature Technical Heat-Pressed Pleated Polyester",
    originalPrice: 520,
    estimatedValue: 260,
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Timeless architectural Japanese fashion. Micro-pleated fabric that moves fluidly, never creases, and rolls up neatly for travel. Open front silhouette with deep side pockets. Looking for archival blazers or cashmere knits.",
    location: {
      city: "Brooklyn, NY",
      neighborhood: "Greenpoint",
      lat: 40.7282,
      lng: -73.9538
    },
    exchangePreference: "Local Meetup",
    status: "available",
    userId: "user-1",
    createdAt: "2026-10-08T11:10:00Z",
    tags: ["issey-miyake", "pleats-please", "japanese-design", "archival"],
    viewsCount: 345,
    savedCount: 92
  },
  {
    id: "item-17",
    title: "Filson Mackinaw Wool Cruiser Jacket",
    category: "Jackets & Coats",
    subcategory: "Heavyweight Wool Cruiser",
    brand: "Filson",
    brandTier: "Sustainable/Heritage",
    size: "40 (M)",
    condition: "Like New",
    color: "Red & Black Buffalo Check",
    material: "100% Virgin Mackinaw Wool 24-oz, Water-repellent",
    originalPrice: 495,
    estimatedValue: 275,
    images: [
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Patented in 1914, the quintessential Pacific Northwest heavy wool coat. 4 front flap pockets with dual hand warmers and full back map pocket. Woven in the USA from dense 24-oz virgin wool that blocks wind and sheds rain.",
    location: {
      city: "New York, NY",
      neighborhood: "SoHo",
      lat: 40.7233,
      lng: -74.003
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-admin",
    createdAt: "2026-10-07T09:30:00Z",
    tags: ["filson", "mackinaw-wool", "cruiser-jacket", "heritage", "made-in-usa"],
    viewsCount: 195,
    savedCount: 44
  },
  {
    id: "item-18",
    title: "Studio Nicholson Sorte Deep Pleat Volume Pants",
    category: "Denim & Pants",
    subcategory: "Wide Leg Trousers",
    brand: "Studio Nicholson",
    brandTier: "Luxury/Designer",
    size: "S / 30",
    condition: "Brand New (Tags)",
    color: "Dark Navy Peached Cotton",
    material: "100% Peached Cotton Twill woven in England",
    originalPrice: 410,
    estimatedValue: 210,
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Iconic curved volume cut with deep front inward pleats and cropped clean hems. Heavyweight peached cotton with a soft velvet-like touch. Brand new with tags. Open to swap for knitwear or chore jackets.",
    location: {
      city: "Brooklyn, NY",
      neighborhood: "Greenpoint",
      lat: 40.7282,
      lng: -73.9538
    },
    exchangePreference: "Local Meetup",
    status: "available",
    userId: "user-1",
    createdAt: "2026-10-10T11:00:00Z",
    tags: ["studio-nicholson", "wide-leg", "minimalist", "architectural"],
    viewsCount: 167,
    savedCount: 38
  },
  {
    id: "item-19",
    title: "Vintage 1970s Schott NYC Steerhide Leather Biker Jacket",
    category: "Vintage & Archival",
    subcategory: "Leather Motorcycle Jacket",
    brand: "Schott NYC Vintage",
    brandTier: "Sustainable/Heritage",
    size: "40 (M)",
    condition: "Well-Loved Vintage",
    color: "Burnished Black Patina",
    material: "Heavyweight Full Grain Steerhide Leather, Talon Zippers",
    originalPrice: 750,
    estimatedValue: 320,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=800&q=80"
    ],
    description: "True archival Schott Perfecto from the late 1970s with original bull label and brass Talon zippers. Heavyweight tea-core leather showing honest patina on cuffs and collar. Pristine red quilted lining.",
    location: {
      city: "New York, NY",
      neighborhood: "Lower East Side",
      lat: 40.718,
      lng: -73.988
    },
    exchangePreference: "Local Meetup",
    status: "available",
    userId: "user-2",
    createdAt: "2026-10-06T14:15:00Z",
    tags: ["schott", "vintage-leather", "biker-jacket", "70s", "archival"],
    viewsCount: 420,
    savedCount: 110
  },
  {
    id: "item-20",
    title: "S\xE9zane Charly Wool-Blend Double-Breasted Trench Blazer",
    category: "Jackets & Coats",
    subcategory: "Tailored Blazer",
    brand: "S\xE9zane",
    brandTier: "Contemporary",
    size: "FR 36 / US 4",
    condition: "Like New",
    color: "Houndstooth Camel / Cream",
    material: "70% Wool, 25% Polyamide, 5% Cashmere",
    originalPrice: 260,
    estimatedValue: 135,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Parisian double-breasted structured blazer cut in micro-houndstooth wool cashmere blend. Tortoiseshell buttons, welt pockets, satin-lined sleeves. Pairs beautifully with raw denim or tailored trousers.",
    location: {
      city: "Queens, NY",
      neighborhood: "Astoria",
      lat: 40.7644,
      lng: -73.9235
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-3",
    createdAt: "2026-10-08T17:00:00Z",
    tags: ["sezane", "parisian", "houndstooth", "blazer", "wool-cashmere"],
    viewsCount: 215,
    savedCount: 46
  },
  {
    id: "item-21",
    title: "Lemaire Seamless Crewneck Yak Wool Sweater",
    category: "Knitwear & Sweaters",
    subcategory: "Fine Yak Wool Knit",
    brand: "Lemaire",
    brandTier: "Luxury/Designer",
    size: "M",
    condition: "Brand New (Tags)",
    color: "Espresso Charcoal Brown",
    material: "50% Yak Wool, 50% Fine Merino Wool",
    originalPrice: 550,
    estimatedValue: 275,
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Designed by Christophe Lemaire & Sarah-Linh Tran. Whole-garment seamless knitting with raw rolled edges. Yak wool offers warmth surpassing cashmere with superior pilling resistance. Unworn with tag.",
    location: {
      city: "Brooklyn, NY",
      neighborhood: "Greenpoint",
      lat: 40.7282,
      lng: -73.9538
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-1",
    createdAt: "2026-10-10T18:00:00Z",
    tags: ["lemaire", "yak-wool", "quiet-luxury", "minimalist", "seamless"],
    viewsCount: 289,
    savedCount: 74
  },
  {
    id: "item-22",
    title: "A.P.C. Petit New Standard Raw Japanese Selvedge",
    category: "Denim & Pants",
    subcategory: "Slim Taper Raw Denim",
    brand: "A.P.C.",
    brandTier: "Contemporary",
    size: "29 / 32",
    condition: "Gently Used",
    color: "Raw Indigo Rigid",
    material: "100% Japanese Red-Ear Selvedge Denim 14.5oz",
    originalPrice: 245,
    estimatedValue: 125,
    images: [
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The benchmark modern raw denim. Unwashed rigid selvedge with orange contrast stitching and engraved silver rivets. Worn lightly around house, zero fading started. Crisp and ready to customize.",
    location: {
      city: "New York, NY",
      neighborhood: "Lower East Side",
      lat: 40.718,
      lng: -73.988
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-2",
    createdAt: "2026-10-07T16:20:00Z",
    tags: ["apc", "raw-denim", "selvedge", "japanese-denim"],
    viewsCount: 198,
    savedCount: 43
  },
  {
    id: "item-23",
    title: "Margaret Howell Tailored Glen Check Wool Trousers",
    category: "Suits & Tailoring",
    subcategory: "Pleated Wool Trousers",
    brand: "Margaret Howell",
    brandTier: "Luxury/Designer",
    size: "UK 8 / US 4",
    condition: "Like New",
    color: "Charcoal Glen Plaid",
    material: "100% British Wool Flannel with Horn Buttons",
    originalPrice: 420,
    estimatedValue: 210,
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Impeccable British tailoring woven in Yorkshire mills. High-waisted silhouette with subtle forward pleats, tapered leg, and buttoned rear welt pockets. Worn once for an editorial shoot.",
    location: {
      city: "Queens, NY",
      neighborhood: "Astoria",
      lat: 40.7644,
      lng: -73.9235
    },
    exchangePreference: "Local Meetup",
    status: "available",
    userId: "user-3",
    createdAt: "2026-10-09T14:10:00Z",
    tags: ["margaret-howell", "wool-trousers", "glen-plaid", "tailoring", "british-made"],
    viewsCount: 242,
    savedCount: 56
  },
  {
    id: "item-24",
    title: "Margaret Howell Irish Linen Oversized Camp Shirt",
    category: "Tops & Shirts",
    subcategory: "Linen Button-Down",
    brand: "Margaret Howell",
    brandTier: "Luxury/Designer",
    size: "M",
    condition: "Like New",
    color: "Natural Oatmeal Flax",
    material: "100% Washed Irish Flax Linen, River Shell Buttons",
    originalPrice: 380,
    estimatedValue: 180,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Sublime British tailoring made with centuries-old Irish linen mill fabric. Relaxed open collar, chest patch pocket, mother-of-pearl buttons. Cool and airy with beautiful natural rumple drape.",
    location: {
      city: "New York, NY",
      neighborhood: "SoHo",
      lat: 40.7233,
      lng: -74.003
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-admin",
    createdAt: "2026-10-05T13:40:00Z",
    tags: ["margaret-howell", "irish-linen", "british-design", "summer-staple"],
    viewsCount: 180,
    savedCount: 37
  },
  {
    id: "item-25",
    title: "Acne Studios 1996 Oversized Raw Denim Trucker Jacket",
    category: "Jackets & Coats",
    subcategory: "Denim Jacket",
    brand: "Acne Studios",
    brandTier: "Luxury/Designer",
    size: "M",
    condition: "Like New",
    color: "Rigid Indigo Denim",
    material: "100% Rigid Organic Cotton Denim with Pink Logo Tab",
    originalPrice: 480,
    estimatedValue: 245,
    images: [
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Iconic 1996 relaxed trucker cut in unwashed raw organic denim. Signature dropped shoulders, embossed copper buttons, and Acne Studios pink bar-tack label. Unworn and crisp.",
    location: {
      city: "Brooklyn, NY",
      neighborhood: "Greenpoint",
      lat: 40.7282,
      lng: -73.9538
    },
    exchangePreference: "Local Meetup",
    status: "available",
    userId: "user-1",
    createdAt: "2026-10-09T18:00:00Z",
    tags: ["acne-studios", "denim-jacket", "raw-denim", "trucker", "scandi-minimal"],
    viewsCount: 380,
    savedCount: 105
  },
  {
    id: "item-26",
    title: "Vintage 1990s Ralph Lauren Polo Country Aztec Knit Cardigan",
    category: "Vintage & Archival",
    subcategory: "Handknit Wool Cardigan",
    brand: "Ralph Lauren Polo Country",
    brandTier: "Sustainable/Heritage",
    size: "L",
    condition: "Well-Loved Vintage",
    color: "Multi Southwestern Earth & Turquoise",
    material: "100% Heavy Handknit Shetland Wool, Carved Wood Buttons",
    originalPrice: 600,
    estimatedValue: 260,
    images: [
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80"
    ],
    description: "True collector grail from Ralph Lauren's iconic Polo Country era. Heavyweight chunky handknit yarn with shawl collar and carved wood buttons. Vibrant dyes preserved beautifully.",
    location: {
      city: "Queens, NY",
      neighborhood: "Astoria",
      lat: 40.7644,
      lng: -73.9235
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-3",
    createdAt: "2026-10-06T10:15:00Z",
    tags: ["ralph-lauren", "polo-country", "aztec", "vintage-grail", "handknit"],
    viewsCount: 325,
    savedCount: 88
  },
  {
    id: "item-27",
    title: "Bode Hand-Embroidered Cotton Souvenir Bowling Shirt",
    category: "Tops & Shirts",
    subcategory: "Embroidered Camp Shirt",
    brand: "Bode",
    brandTier: "Luxury/Designer",
    size: "M/L",
    condition: "Like New",
    color: "Antique Off-White / Red Multi",
    material: "100% Repurposed Deadstock Cotton Voile with Silk Threading",
    originalPrice: 480,
    estimatedValue: 250,
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Bode signature wearable storytelling. Cut from antique deadstock textiles with chainstitch souvenir motifs. Boxy camp collar and real mother-of-pearl buttons. Unmistakable heirloom piece.",
    location: {
      city: "New York, NY",
      neighborhood: "Lower East Side",
      lat: 40.718,
      lng: -73.988
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-2",
    createdAt: "2026-10-10T12:30:00Z",
    tags: ["bode", "chainstitch", "deadstock", "heirloom", "bowling-shirt"],
    viewsCount: 265,
    savedCount: 67
  },
  {
    id: "item-28",
    title: "Nudie Jeans Lean Dean Dry Deep Selvedge Organic Cotton",
    category: "Denim & Pants",
    subcategory: "Slim Taper Selvedge",
    brand: "Nudie Jeans",
    brandTier: "Sustainable/Heritage",
    size: "32/30",
    condition: "Brand New (Tags)",
    color: "Dry Deep Indigo Selvedge",
    material: "100% Certified Organic Turkish Cotton, Orange Selvedge ID",
    originalPrice: 220,
    estimatedValue: 115,
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Brand new with original tag booklet and warranty card. 100% organic cotton selvedge denim from sustainable pioneer Nudie. Classic slim taper cut with orange thread on all seams and leather back patch.",
    location: {
      city: "New York, NY",
      neighborhood: "Lower East Side",
      lat: 40.718,
      lng: -73.988
    },
    exchangePreference: "Both",
    status: "available",
    userId: "user-2",
    createdAt: "2026-10-11T09:00:00Z",
    tags: ["nudie-jeans", "organic-denim", "selvedge", "sustainable-fashion"],
    viewsCount: 172,
    savedCount: 39
  }
];
const SEED_SWAPS = [
  {
    id: "swap-101",
    requesterId: "user-1",
    // Mia
    receiverId: "user-2",
    // Alex
    requestedItemId: "item-6",
    // Carhartt Michigan Chore Coat ($110)
    offeredItemIds: ["item-5"],
    // Paloma Wool Silk Midi ($120)
    status: "negotiating",
    exchangeMethod: "Local Meetup",
    meetupLocation: "Tompkins Square Park / Blue Bottle Coffee (LES)",
    initialMessage: "Hey Alex! Love your Michigan chore coat. Would you be open to swapping it with my Paloma Wool silk wrap dress? Values are virtually identical and we are just across the bridge.",
    createdAt: "2026-10-09T18:22:00Z",
    updatedAt: "2026-10-10T10:15:00Z",
    agreementConfirmedByRequester: true,
    agreementConfirmedByReceiver: false
  },
  {
    id: "swap-102",
    requesterId: "user-2",
    // Alex
    receiverId: "user-3",
    // Sarah
    requestedItemId: "item-4",
    // Aquascutum Trench ($190)
    offeredItemIds: ["item-1", "item-12"],
    // Patagonia Fleece ($135) + Stussy Vest ($105) = $240
    status: "pending",
    exchangeMethod: "Courier Shipping",
    initialMessage: "Hi Sarah, your British wool trench is a dream piece. I am offering a bundle: my Patagonia Retro-X fleece plus the St\xFCssy mohair vest to make it a high-value exchange for you!",
    createdAt: "2026-10-10T14:40:00Z",
    updatedAt: "2026-10-10T14:40:00Z",
    agreementConfirmedByRequester: true,
    agreementConfirmedByReceiver: false
  },
  {
    id: "swap-103",
    requesterId: "user-3",
    // Sarah
    receiverId: "user-1",
    // Mia
    requestedItemId: "item-2",
    // Ganni Wool Cardigan ($165)
    offeredItemIds: ["item-7"],
    // Toteme Striped Knit ($215)
    status: "accepted",
    exchangeMethod: "Local Meetup",
    meetupLocation: "McCarren Park Greenmarket Entrance, Brooklyn",
    initialMessage: "Hi Mia! Would adore trading my Toteme nautical alpaca knit for your sage Ganni cardigan if you are up for a cozy knitwear exchange!",
    createdAt: "2026-10-07T11:00:00Z",
    updatedAt: "2026-10-08T09:30:00Z",
    agreementConfirmedByRequester: true,
    agreementConfirmedByReceiver: true
  },
  {
    id: "swap-104",
    requesterId: "user-1",
    // Mia
    receiverId: "user-admin",
    // Elena
    requestedItemId: "item-9",
    // Barbour Beaufort ($185)
    offeredItemIds: ["item-8"],
    // Toast UK Corduroy Skirt ($125)
    status: "completed",
    exchangeMethod: "Local Meetup",
    meetupLocation: "SoHo Community Swap Hub (Broadway & Prince)",
    initialMessage: "Completed swap with Elena! Smooth exchange and verified condition.",
    createdAt: "2026-09-28T14:00:00Z",
    updatedAt: "2026-10-01T16:00:00Z",
    agreementConfirmedByRequester: true,
    agreementConfirmedByReceiver: true
  }
];
const SEED_MESSAGES = [
  {
    id: "msg-1",
    swapRequestId: "swap-101",
    senderId: "user-1",
    text: "Hey Alex! Love your Michigan chore coat. Would you be open to swapping it with my Paloma Wool silk wrap dress? Values are virtually identical and we are just across the bridge.",
    timestamp: "2026-10-09T18:22:00Z",
    type: "text"
  },
  {
    id: "msg-2",
    swapRequestId: "swap-101",
    senderId: "user-2",
    text: "Hey Mia! The Paloma Wool dress is stunning\u2014my sister has actually been looking for one in terracotta. Could you confirm the pit-to-pit measurement and if there are any silk pulls?",
    timestamp: "2026-10-09T19:04:00Z",
    type: "text"
  },
  {
    id: "msg-3",
    swapRequestId: "swap-101",
    senderId: "user-1",
    text: 'Zero pulls! It is 18.5" pit-to-pit with an adjustable wrap tie so it easily accommodates sizes 2 through 6. The Carhartt coat fits true to size L right?',
    timestamp: "2026-10-09T19:35:00Z",
    type: "text"
  },
  {
    id: "msg-4",
    swapRequestId: "swap-101",
    senderId: "user-2",
    text: "Yes, classic boxy workwear cut with plenty of room to layer a hoodie underneath. Are you free Sunday morning for a coffee meetup near Tompkins Square Park?",
    timestamp: "2026-10-10T09:12:00Z",
    type: "text"
  },
  {
    id: "msg-5",
    swapRequestId: "swap-101",
    senderId: "user-1",
    text: 'Sunday 11 AM at Blue Bottle / Tompkins Square sounds wonderful! I clicked "Confirm Agreement" on my side.',
    timestamp: "2026-10-10T10:15:00Z",
    type: "agreement_confirmed"
  }
];
const SEED_DISPUTES = [
  {
    id: "disp-201",
    swapRequestId: "swap-prev-99",
    reporterId: "user-2",
    reportedUserId: "user-ext-9",
    reason: "Condition Mismatched",
    description: 'Item was described as "Like New", but arrived with a faded collar and faint coffee mark on the lower hem. User requested mediation for fair swap credit adjustment or return.',
    status: "investigating",
    adminNotes: "Requested high-resolution photo evidence of the stain from Alex. Awaiting response from reported user.",
    createdAt: "2026-10-08T11:20:00Z"
  },
  {
    id: "disp-202",
    swapRequestId: "swap-prev-88",
    reporterId: "user-3",
    reportedUserId: "user-ext-12",
    reason: "Damaged in Transit",
    description: "Courier box arrived crushed in heavy rain. Garment dampness caused wool dye bleeding.",
    status: "resolved",
    adminNotes: "Facilitated local dry cleaning credit voucher and courier insurance claim. Both swappers settled cordially.",
    resolution: "Resolved via eco-cleaning dry voucher & insurance payout.",
    createdAt: "2026-10-04T15:30:00Z"
  }
];
const LOCAL_SWAP_HUBS = [
  {
    name: "Greenpoint Library Eco-Hub",
    address: "107 Norman Ave, Brooklyn, NY",
    lat: 40.7262,
    lng: -73.9515,
    hours: "Mon-Sat 10:00 - 18:00",
    type: "Drop-off Locker & Community Swap Corner"
  },
  {
    name: "Tompkins Square Park Coffee & Exchange",
    address: "Avenue A & E 9th St, Lower East Side, NY",
    lat: 40.7264,
    lng: -73.9818,
    hours: "Daily 08:00 - 20:00",
    type: "Designated Friendly Meetup Point"
  },
  {
    name: "Astoria Sustainable Living Collective",
    address: "31-18 Broadway, Astoria, Queens, NY",
    lat: 40.7615,
    lng: -73.9248,
    hours: "Tue-Sun 11:00 - 19:00",
    type: "Clothes Inspection & Fitting Booth"
  },
  {
    name: "SoHo Zero-Waste Flagship Station",
    address: "462 Broadway, New York, NY",
    lat: 40.7208,
    lng: -74.0001,
    hours: "Daily 10:00 - 21:00",
    type: "Official Verification & Weigh-in Station"
  }
];
export {
  LOCAL_SWAP_HUBS,
  SEED_DISPUTES,
  SEED_ITEMS,
  SEED_MESSAGES,
  SEED_SWAPS,
  SEED_USERS
};
