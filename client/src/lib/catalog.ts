export type ProductSpecification = {
  label: string;
  value: string;
};

export type ProductCategory = "Respiratory protection" | "Protective wear" | "Exam supplies";
export type CategoryLandingSlug = "protective-wear" | "exam-supplies";

export type CatalogProduct = {
  id: number;
  slug: string;
  title: string;
  shortName: string;
  image: string;
  detailImage: string;
  currentPrice: number | null;
  originalPrice?: number;
  category: ProductCategory;
  label?: string;
  filterAttributes?: Record<string, string>;
  detail: string;
  availability: string;
  overview: string;
  useCase: string;
  specifications: ProductSpecification[];
  procurementNote: string;
  manufacturerUrl: string;
};

export const brandSymbolImage = "/manus-storage/devon-symbol_f677f3b3.png";

export const productCatalog: CatalogProduct[] = [
  {
    id: 679,
    slug: "3m-8200-07023-n95",
    title: "3M™ Particulate Respirator 8200 / 07023 (AAD), N95",
    shortName: "3M™ 8200 / 07023 N95",
    image: "/manus-storage/devon-product-8200-detail_8036510c.jpg",
    detailImage: "/manus-storage/devon-product-8200-detail_8036510c.jpg",
    currentPrice: 30,
    category: "Respiratory protection",
    label: "N95",
    detail: "Particulate respirator",
    availability: "Catalog line / available for direct order",
    overview:
      "A cup-shaped particulate respirator for procurement teams standardizing basic respiratory stock. The 8200 profile keeps the fit components visible at a glance for fast comparison.",
    useCase: "General particulate-respirator procurement where the manufacturer’s use and program guidance have been reviewed.",
    specifications: [
      { label: "Respirator class", value: "N95 particulate respirator" },
      { label: "Fit components", value: "Adjustable noseclip and cushioning nose foam" },
      { label: "Strap configuration", value: "Stretchable straps" },
      { label: "Use framing", value: "Follow manufacturer instructions; occupational use is managed through a respiratory-protection program" },
    ],
    procurementNote: "Product details are a procurement reference. Confirm the current manufacturer data sheet and your program requirements before purchase or use.",
    manufacturerUrl: "https://www.3m.com/3M/en_US/hd-consumer-safety-product-selector/disposable-respirators/8200/",
  },
  {
    id: 680,
    slug: "3m-aura-1870-plus-n95",
    title: "3M™ Aura™ Health Care Particulate Respirator and Surgical Mask, 1870+, N95",
    shortName: "3M™ Aura™ 1870+ N95",
    image: "/manus-storage/devon-product-aura-detail_f679140f.jpg",
    detailImage: "/manus-storage/devon-product-aura-detail_f679140f.jpg",
    currentPrice: null,
    category: "Respiratory protection",
    label: "Request pricing",
    detail: "Healthcare respirator and surgical mask",
    availability: "Pricing by organizational quote",
    overview:
      "A three-panel healthcare particulate respirator and surgical mask for teams that need a concise, evidence-led comparison of respiratory and fluid-resistance characteristics.",
    useCase: "Healthcare environments in which the purchaser’s infection-control and respiratory-protection protocols specify this product class.",
    specifications: [
      { label: "Respirator class", value: "NIOSH-approved N95 for certain non-oil particulates" },
      { label: "Fluid resistance", value: "ASTM F1862 at 160 mm Hg" },
      { label: "Bacterial filtration", value: ">99% BFE according to ASTM F2101" },
      { label: "Design", value: "Three-panel construction designed to fit a broad range of face shapes and sizes" },
    ],
    procurementNote: "The manufacturer identifies this item as FDA-cleared for use as a surgical mask. Verify the current manufacturer documentation, local policy, and required fit-testing process.",
    manufacturerUrl: "https://www.3m.com/3M/en_US/p/d/b00038112/",
  },
  {
    id: 681,
    slug: "3m-1860-1860s-n95",
    title: "3M™ Disposable Respirator 1860, 1860S, N95",
    shortName: "3M™ 1860 / 1860S N95",
    image: "/manus-storage/devon-product-1860-detail_7c81b186.jpg",
    detailImage: "/manus-storage/devon-product-1860-detail_7c81b186.jpg",
    currentPrice: 60,
    originalPrice: 75,
    category: "Respiratory protection",
    label: "Save 20%",
    detail: "Disposable healthcare respirator",
    availability: "Catalog line / available for direct order",
    overview:
      "A cup-shaped healthcare particulate respirator and surgical mask family, presented with the distinction between standard and small sizing for clearer purchasing conversations.",
    useCase: "Healthcare procurement where users are managed through an applicable respiratory-protection program and the selected size has been evaluated by the organization.",
    specifications: [
      { label: "Respirator class", value: "NIOSH N95; at least 95% efficiency against certain non-oil particulates" },
      { label: "Healthcare use", value: "Manufacturer identifies FDA-cleared surgical-mask use and fluid resistance" },
      { label: "Comfort elements", value: "Soft inner material, nose foam, and braided headbands" },
      { label: "Fit components", value: "Adjustable noseclip; standard and small options" },
    ],
    procurementNote: "The manufacturer notes CDC Mycobacterium tuberculosis exposure-control guidance. Confirm product selection, fit testing, and use requirements with your organization.",
    manufacturerUrl: "https://www.3m.com/3M/en_US/p/d/b00038114/",
  },
  {
    id: 682,
    slug: "3m-vflex-1804-1804s",
    title: "3M™ 1804, 1804S Particulate Respirators",
    shortName: "3M™ 1804 / 1804S",
    image: "/manus-storage/devon-product-1804-detail_2e9b8d45.jpg",
    detailImage: "/manus-storage/devon-product-1804-detail_2e9b8d45.jpg",
    currentPrice: 100,
    originalPrice: 120,
    category: "Respiratory protection",
    label: "Save 17%",
    detail: "Healthcare particulate respirator",
    availability: "Catalog line / available for direct order",
    overview:
      "A VFlex-style healthcare particulate respirator family with a flat-fold profile, shown for teams comparing sizing options and fit features across high-turnover respiratory stock.",
    useCase: "Healthcare respiratory-supply purchasing where the buyer has confirmed the current product documentation and organizational requirements.",
    specifications: [
      { label: "Respirator class", value: "N95 particulate respirator" },
      { label: "Form factor", value: "VFlex-style pleated, flat-fold profile" },
      { label: "Fit components", value: "Adjustable noseclip with a small-size option" },
      { label: "Selection note", value: "Compare the 1804 and 1804S sizing with the current manufacturer instructions" },
    ],
    procurementNote: "Review the manufacturer’s current technical information, applicable approval details, and your respiratory program before placing a clinical order.",
    manufacturerUrl: "https://www.3m.com/3M/en_US/p/d/b00038115/",
  },
  {
    id: 683,
    slug: "makrite-9500-n95",
    title: "Makrite 9500-N95",
    shortName: "Makrite 9500-N95",
    image: "/manus-storage/devon-product-makrite-detail_8ef5fa88.jpg",
    detailImage: "/manus-storage/devon-product-makrite-detail_8ef5fa88.jpg",
    currentPrice: 50,
    originalPrice: 60,
    category: "Respiratory protection",
    label: "Save 17%",
    detail: "N95 face mask",
    availability: "Catalog line / lot documentation should be confirmed",
    overview:
      "A pre-formed cone-style particulate respirator listed for teams maintaining alternate respiratory inventory. The detail record emphasizes traceability rather than unsupported clinical claims.",
    useCase: "Procurement review for alternate respiratory stock after the buyer confirms the particular lot’s current manufacturer documents and applicable approvals.",
    specifications: [
      { label: "Product form", value: "Disposable, pre-formed cone particulate respirator" },
      { label: "Fit component", value: "Adjustable nose clip" },
      { label: "Procurement control", value: "Verify the specific lot’s current manufacturer labeling and documentation" },
      { label: "Reference", value: "See manufacturer product information before ordering" },
    ],
    procurementNote: "Do not rely on this summary to confirm approvals or performance. Obtain and review the current data sheet and lot documentation before purchase or use.",
    manufacturerUrl: "https://makrite.com/product/9500-n95/",
  },
  {
    id: 701,
    slug: "isolation-gown-level-2",
    title: "Fluid-Resistant Isolation Gown, Level 2",
    shortName: "Level 2 Isolation Gown",
    image: "/manus-storage/devon-category-protection_ce411a48.jpg",
    detailImage: "/manus-storage/devon-category-protection_ce411a48.jpg",
    currentPrice: 48,
    category: "Protective wear",
    label: "Barrier gown",
    detail: "SMS isolation gown",
    availability: "Catalog line / direct-order quantity",
    overview: "A disposable isolation-gown record for teams comparing barrier designation, closure, and coverage before adding a high-turnover apparel line.",
    useCase: "Use this record to compare the listed barrier class and garment configuration against the current facility protocol.",
    specifications: [{ label: "Barrier class", value: "AAMI Level 2 listing; confirm current product documentation" }, { label: "Material", value: "SMS nonwoven construction" }, { label: "Cuff", value: "Knit cuff profile" }, { label: "Closure", value: "Neck tie and waist tie configuration" }],
    procurementNote: "Confirm the current barrier designation, size range, and packaging configuration before placing a clinical order.",
    manufacturerUrl: "https://devonmedicalsupply.com/",
    filterAttributes: { wearType: "Isolation gowns", barrier: "Level 2", material: "SMS nonwoven" },
  },
  {
    id: 702,
    slug: "nitrile-examination-gloves",
    title: "Nitrile Examination Gloves, Powder-Free",
    shortName: "Nitrile Exam Gloves",
    image: "/manus-storage/devon-category-protection_ce411a48.jpg",
    detailImage: "/manus-storage/devon-category-protection_ce411a48.jpg",
    currentPrice: 18,
    category: "Protective wear",
    label: "Nitrile",
    detail: "Powder-free examination gloves",
    availability: "Catalog line / direct-order quantity",
    overview: "A glove inventory record designed for comparing material choice, tactile use, and box-count procurement across everyday clinical workflows.",
    useCase: "For routine examination and room-turnover stock where the buyer has reviewed the current product labeling and intended use.",
    specifications: [{ label: "Material", value: "Nitrile" }, { label: "Finish", value: "Powder-free" }, { label: "Fit", value: "Ambidextrous exam-glove profile" }, { label: "Pack cue", value: "Verify current box count and available sizes" }],
    procurementNote: "Check sizing, packaging, and current product labeling before setting replenishment quantities.",
    manufacturerUrl: "https://devonmedicalsupply.com/",
    filterAttributes: { wearType: "Gloves", barrier: "Standard protection", material: "Nitrile" },
  },
  {
    id: 703,
    slug: "disposable-face-shield",
    title: "Disposable Face Shield with Foam Brow Band",
    shortName: "Disposable Face Shield",
    image: "/manus-storage/devon-category-protection_ce411a48.jpg",
    detailImage: "/manus-storage/devon-category-protection_ce411a48.jpg",
    currentPrice: null,
    category: "Protective wear",
    label: "Quote line",
    detail: "Clear splash barrier",
    availability: "Pricing by organizational quote",
    overview: "A clear-face-shield record for teams building splash-barrier quantities by shift, department, or facility-wide supply plan.",
    useCase: "For procurement review when facility policy specifies a disposable face-shield configuration.",
    specifications: [{ label: "Lens material", value: "Clear PET shield" }, { label: "Forehead contact", value: "Foam brow band" }, { label: "Retention", value: "Elastic headband" }, { label: "Order framing", value: "Request pricing for organizational quantities" }],
    procurementNote: "Confirm visibility, splash-barrier, and single-use requirements with the current facility protocol before ordering.",
    manufacturerUrl: "https://devonmedicalsupply.com/",
    filterAttributes: { wearType: "Face shields", barrier: "Splash barrier", material: "PET shield" },
  },
  {
    id: 704,
    slug: "disposable-bouffant-caps",
    title: "Disposable Bouffant Caps, 24 in.",
    shortName: "24 in. Bouffant Caps",
    image: "/manus-storage/devon-category-protection_ce411a48.jpg",
    detailImage: "/manus-storage/devon-category-protection_ce411a48.jpg",
    currentPrice: 14.5,
    category: "Protective wear",
    label: "Headwear",
    detail: "Disposable procedural cap",
    availability: "Catalog line / direct-order quantity",
    overview: "A compact headwear record for teams separating low-risk procedural apparel from higher-barrier gown and glove stock.",
    useCase: "For procedure, food-service, or controlled-room stock where facility policy defines the required head-covering profile.",
    specifications: [{ label: "Material", value: "Spunbond polypropylene" }, { label: "Diameter", value: "24 in. expanded profile" }, { label: "Retention", value: "Elastic edge" }, { label: "Use framing", value: "Disposable single-use headwear" }],
    procurementNote: "Verify diameter, color, and pack configuration before adding this line to a recurring replenishment list.",
    manufacturerUrl: "https://devonmedicalsupply.com/",
    filterAttributes: { wearType: "Headwear", barrier: "Low-risk coverage", material: "Spunbond" },
  },
  {
    id: 711,
    slug: "aneroid-blood-pressure-kit",
    title: "Aneroid Blood Pressure Kit with Adult Cuff",
    shortName: "Aneroid BP Kit",
    image: "/manus-storage/devon-category-exam_7f52e62e.jpg",
    detailImage: "/manus-storage/devon-category-exam_7f52e62e.jpg",
    currentPrice: 70,
    category: "Exam supplies",
    label: "Vitals",
    detail: "Manual blood pressure set",
    availability: "Catalog line / direct-order quantity",
    overview: "A manual-vitals record for teams comparing cuff format, diagnostic reuse, and screening-room replenishment needs.",
    useCase: "For exam rooms and screening settings that specify a manual blood-pressure instrument and compatible cuff range.",
    specifications: [{ label: "Instrument", value: "Aneroid sphygmomanometer" }, { label: "Cuff", value: "Adult cuff profile" }, { label: "Use style", value: "Reusable instrument" }, { label: "Procurement cue", value: "Verify included cuff sizes and calibration policy" }],
    procurementNote: "Confirm calibration, cuff-size coverage, and facility maintenance policy before ordering a recurring instrument line.",
    manufacturerUrl: "https://devonmedicalsupply.com/",
    filterAttributes: { instrument: "Vitals", useStyle: "Reusable", setting: "Clinical screening" },
  },
  {
    id: 712,
    slug: "digital-oral-thermometer",
    title: "Digital Oral Thermometer with Protective Case",
    shortName: "Digital Oral Thermometer",
    image: "/manus-storage/devon-category-exam_7f52e62e.jpg",
    detailImage: "/manus-storage/devon-category-exam_7f52e62e.jpg",
    currentPrice: 24,
    category: "Exam supplies",
    label: "Vitals",
    detail: "Digital temperature tool",
    availability: "Catalog line / direct-order quantity",
    overview: "A temperature-tool record for teams standardizing quick screening supplies across examination and intake workflows.",
    useCase: "For routine temperature screening where current cleaning, storage, and accessory procedures have been established.",
    specifications: [{ label: "Instrument", value: "Digital oral thermometer" }, { label: "Storage", value: "Protective storage case" }, { label: "Use style", value: "Reusable instrument" }, { label: "Workflow", value: "Screening and intake support" }],
    procurementNote: "Confirm cleaning protocol, replacement policy, and any required accessories before purchasing.",
    manufacturerUrl: "https://devonmedicalsupply.com/",
    filterAttributes: { instrument: "Vitals", useStyle: "Reusable", setting: "Exam room" },
  },
  {
    id: 713,
    slug: "acoustic-stethoscope",
    title: "Acoustic Stethoscope, Navy Tube",
    shortName: "Navy Acoustic Stethoscope",
    image: "/manus-storage/devon-category-exam_7f52e62e.jpg",
    detailImage: "/manus-storage/devon-category-exam_7f52e62e.jpg",
    currentPrice: null,
    category: "Exam supplies",
    label: "Quote line",
    detail: "Reusable diagnostic tool",
    availability: "Pricing by organizational quote",
    overview: "A diagnostic-tool record for teams setting an exam-room quantity plan across clinical, occupational-health, or screening locations.",
    useCase: "For diagnostic supply plans where the organization has selected the appropriate acoustic-tool profile and maintenance process.",
    specifications: [{ label: "Instrument", value: "Acoustic stethoscope" }, { label: "Tube", value: "Navy flexible tubing" }, { label: "Use style", value: "Reusable instrument" }, { label: "Order framing", value: "Quantity-led organizational pricing" }],
    procurementNote: "Confirm acoustic performance, infection-control procedure, and accessory needs with the organization before ordering.",
    manufacturerUrl: "https://devonmedicalsupply.com/",
    filterAttributes: { instrument: "Diagnostics", useStyle: "Reusable", setting: "Exam room" },
  },
  {
    id: 714,
    slug: "specimen-collection-pack",
    title: "Specimen Collection Pack with Containers",
    shortName: "Specimen Collection Pack",
    image: "/manus-storage/devon-category-exam_7f52e62e.jpg",
    detailImage: "/manus-storage/devon-category-exam_7f52e62e.jpg",
    currentPrice: 32,
    category: "Exam supplies",
    label: "Disposable",
    detail: "Collection consumable set",
    availability: "Catalog line / direct-order quantity",
    overview: "A consumable-set record for teams organizing specimen-collection components by department, kit contents, and planned monthly volume.",
    useCase: "For collection workflows that have specified the required container and handling components.",
    specifications: [{ label: "Supply line", value: "Specimen collection consumables" }, { label: "Contents", value: "Containers and basic collection components" }, { label: "Use style", value: "Disposable consumable set" }, { label: "Workflow", value: "Collection-point replenishment" }],
    procurementNote: "Confirm the specific kit contents, container volume, and handling requirements before placing a clinical order.",
    manufacturerUrl: "https://devonmedicalsupply.com/",
    filterAttributes: { instrument: "Specimen collection", useStyle: "Disposable", setting: "Collection point" },
  },
];

export const getProductBySlug = (slug: string) =>
  productCatalog.find((product) => product.slug === slug);

export const getRelatedProducts = (slug: string) =>
  productCatalog.filter((product) => product.slug !== slug && product.category === getProductBySlug(slug)?.category).slice(0, 3);

export const getCategoryProducts = (category: ProductCategory) =>
  productCatalog.filter((product) => product.category === category);

export const getCategoryHref = (category: ProductCategory) => {
  if (category === "Protective wear") return "/categories/protective-wear";
  if (category === "Exam supplies") return "/categories/exam-supplies";
  return "/#catalog";
};

export const categoryLandingData: Record<CategoryLandingSlug, {
  category: ProductCategory;
  title: string;
  index: string;
  headline: string;
  emphasis: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  metric: string;
  procurementCue: string;
  filterDescription: string;
  assurances: Array<{ label: string; detail: string }>;
  filters: Array<{ key: string; label: string; shortLabel: string; options: string[] }>;
}> = {
  "protective-wear": {
    category: "Protective wear", title: "Protective wear", index: "02", headline: "Protection by", emphasis: "the workday.", description: "Build a more legible apparel supply line around garment type, barrier target, and material—then open any record for the procurement detail behind the product.", heroImage: "/manus-storage/devon-protective-wear-hero_5761b87c.jpg", heroAlt: "Protective apparel and PPE arranged on a clinical procurement workstation", metric: "04 essential apparel records", procurementCue: "Filter by barrier target and material", filterDescription: "These filters mirror the information purchasing teams use when separating everyday coverage from splash-barrier and material-specific stock.", assurances: [{ label: "Category logic", detail: "Compare wear type, barrier target, and material in one place." }, { label: "Inventory detail", detail: "Open a record before adding a line to an order." }, { label: "Quote-ready", detail: "Use any product record for quantity-led organizational pricing." }], filters: [{ key: "wearType", label: "Wear type", shortLabel: "wear types", options: ["Isolation gowns", "Gloves", "Face shields", "Headwear"] }, { key: "barrier", label: "Barrier target", shortLabel: "barrier targets", options: ["Level 2", "Standard protection", "Splash barrier", "Low-risk coverage"] }, { key: "material", label: "Material", shortLabel: "materials", options: ["SMS nonwoven", "Nitrile", "PET shield", "Spunbond"] }],
  },
  "exam-supplies": {
    category: "Exam supplies", title: "Exam supplies", index: "03", headline: "Exam room", emphasis: "readiness.", description: "Organize everyday diagnostic and collection stock by instrument family, reuse state, and clinical workflow—without treating every exam-room item as the same supply decision.", heroImage: "/manus-storage/devon-category-exam_7f52e62e.jpg", heroAlt: "Exam supplies and diagnostic tools arranged on a clinical procurement workstation", metric: "04 exam-room records", procurementCue: "Filter by instrument and workflow", filterDescription: "Use these category controls to separate vital-sign instruments, diagnostic tools, and disposable collection lines before building your replenishment order.", assurances: [{ label: "Workflow sorting", detail: "Separate screening, exam-room, and collection-point supply needs." }, { label: "Reusable or disposable", detail: "Compare operating instruments with recurring consumable lines." }, { label: "Order continuity", detail: "Move from a category record to cart or organization quote." }], filters: [{ key: "instrument", label: "Instrument family", shortLabel: "instrument families", options: ["Vitals", "Diagnostics", "Specimen collection"] }, { key: "useStyle", label: "Reuse state", shortLabel: "reuse states", options: ["Reusable", "Disposable"] }, { key: "setting", label: "Workflow setting", shortLabel: "workflow settings", options: ["Clinical screening", "Exam room", "Collection point"] }],
  },
};

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
