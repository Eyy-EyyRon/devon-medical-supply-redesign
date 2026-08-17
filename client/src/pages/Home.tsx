/**
 * Care Logistics Ledger: a warm editorial wholesale storefront.
 * The catalog is deliberately concise, with quick view and bulk-quote paths for purchasing teams.
 */
import { QuickViewDialog } from "@/components/QuickViewDialog";
import { QuoteDialog, type QuoteLine } from "@/components/QuoteDialog";
import { useCart } from "@/contexts/CartContext";
import { brandSymbolImage, formatCurrency, productCatalog, type CatalogProduct } from "@/lib/catalog";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileText,
  Filter,
  Menu,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Link } from "wouter";

const heroImage = "/manus-storage/devon-hero-clinical-supply_784bec87.jpg";
const respiratoryImage = "/manus-storage/devon-category-respiratory_4b7fa2d6.jpg";
const protectionImage = "/manus-storage/devon-category-protection_ce411a48.jpg";
const examImage = "/manus-storage/devon-category-exam_7f52e62e.jpg";

const categoryCards = [
  { name: "Respiratory protection", summary: "Masks & respirators", image: respiratoryImage, number: "01", href: "/#catalog" },
  { name: "Protective wear", summary: "Gowns, gloves & coveralls", image: protectionImage, number: "02", href: "/categories/protective-wear" },
  { name: "Exam supplies", summary: "Tools & consumables", image: examImage, number: "03", href: "/categories/exam-supplies" },
];

export default function Home() {
  const { cart, cartItems, cartCount, cartTotal, addItem, updateQuantity } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [sort, setSort] = useState("featured");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All products");
  const [quickViewProduct, setQuickViewProduct] = useState<CatalogProduct | null>(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteSource, setQuoteSource] = useState<"product" | "cart">("product");
  const [quoteLines, setQuoteLines] = useState<QuoteLine[]>([]);

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const selected = productCatalog.filter((product) => {
      const isCategoryMatch = selectedCategory === "All products" || product.category === selectedCategory;
      const isSearchMatch = !normalizedSearch || product.title.toLowerCase().includes(normalizedSearch) || product.detail.toLowerCase().includes(normalizedSearch);
      return isCategoryMatch && isSearchMatch;
    });
    if (sort === "price-low") return [...selected].sort((a, b) => (a.currentPrice ?? Number.MAX_VALUE) - (b.currentPrice ?? Number.MAX_VALUE));
    if (sort === "price-high") return [...selected].sort((a, b) => (b.currentPrice ?? -1) - (a.currentPrice ?? -1));
    return selected;
  }, [searchTerm, selectedCategory, sort]);

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCartOpen(false);
        setIsMobileMenuOpen(false);
        setIsFiltersOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, []);

  const scrollToCatalog = () => {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsMobileMenuOpen(false);
  };

  const selectCategory = (category: string) => {
    setSelectedCategory(category);
    scrollToCatalog();
  };

  const openProductQuote = (product: CatalogProduct, quantity = 1) => {
    setQuoteSource("product");
    setQuoteLines([{ product, quantity: cart[product.id] ?? quantity }]);
    setQuickViewProduct(null);
    setIsQuoteOpen(true);
  };

  const openCartQuote = () => {
    if (cartItems.length === 0) {
      toast.info("Add a product first", { description: "Your cart can become a bulk-quote request as soon as it has a line item." });
      return;
    }
    setQuoteSource("cart");
    setQuoteLines(cartItems.map((item) => ({ product: item.product, quantity: item.quantity })));
    setIsQuoteOpen(true);
  };

  const addToCart = (product: CatalogProduct, quantity = 1) => {
    if (product.currentPrice === null) {
      openProductQuote(product, quantity);
      return;
    }
    addItem(product, quantity);
    toast.success(`${product.shortName} added`, { description: `${quantity} unit${quantity === 1 ? "" : "s"} is now in your order cart.` });
  };

  const showAccountMessage = () => toast.info("Account access", { description: "Saved ordering profiles can be connected after the purchasing workflow is finalized." });

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7f5f0] text-[#14243c]">
      <div className="service-ledger"><div className="site-shell service-ledger__inner"><p><span className="service-ledger__dot" /> Supplying corporate and government teams with clinical essentials.</p><div className="service-ledger__actions"><a href="tel:+18609451177">+1 (860) 945-1177</a><span aria-hidden="true" /><button onClick={showAccountMessage}>Sign in / Register</button></div></div></div>
      <header className="site-header"><div className="site-shell header-main">
        <a className="brand" href="#top" aria-label="Devon Supply home"><span className="brand__mark" aria-hidden="true"><img className="brand__generated-symbol" src={brandSymbolImage} alt="" /><i className="brand__tab brand__tab--one" /><i className="brand__tab brand__tab--two" /><i className="brand__tab brand__tab--three" /><i className="brand__tab brand__tab--four" /></span><span className="brand__type"><strong>DEVON</strong><em>SUPPLY</em><small>Medical wholesaler</small></span></a>
        <nav className="desktop-nav" aria-label="Primary navigation"><a className="is-active" href="#catalog">Shop</a><button onClick={() => selectCategory("Respiratory protection")}>Respiratory</button><Link href="/categories/protective-wear">Protective wear</Link><Link href="/categories/exam-supplies">Exam supplies</Link><button onClick={openCartQuote}>For organizations</button></nav>
        <div className="header-actions"><label className="header-search"><Search size={17} aria-hidden="true" /><input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search supplies" aria-label="Search supplies" /></label><button className="header-icon-button desktop-only" onClick={showAccountMessage} aria-label="Account"><UserRound size={20} /></button><button className="cart-trigger" onClick={() => setIsCartOpen(true)} aria-label={`Open cart with ${cartCount} items`}><ShoppingBag size={20} /><span className="cart-trigger__label">Cart</span>{cartCount > 0 && <span className="cart-trigger__count">{cartCount}</span>}</button><button className="header-icon-button mobile-only" onClick={() => setIsMobileMenuOpen(true)} aria-label="Open navigation"><Menu size={22} /></button></div>
      </div></header>

      <main id="top">
        <section className="hero-section"><div className="site-shell hero-shell"><div className="hero-copy"><p className="eyebrow"><span>Supply room / 2026</span></p><h1>Clinical essentials, <i>kept in view.</i></h1><p className="hero-copy__body">A more considered way to source everyday PPE and medical supplies for teams that have no time for procurement friction.</p><div className="hero-copy__actions"><button className="button button--primary" onClick={scrollToCatalog}>Browse respiratory <ArrowRight size={18} /></button><button className="button button--quiet" onClick={openCartQuote}>Request a bulk quote <ChevronRight size={18} /></button></div><div className="hero-proof"><div><PackageCheck size={20} /><span>Wholesale-focused catalog</span></div><div><FileText size={20} /><span>Quote from any cart</span></div></div></div><div className="hero-visual"><img src={heroImage} alt="Organized medical supply workstation with PPE and clinical tools" /><div className="hero-visual__stamp"><Sparkles size={16} /><span>Clearer orders start here</span></div></div></div></section>
        <div className="route-connector" aria-hidden="true"><div className="site-shell route-connector__inner"><span>01 / Select</span><i /><span>02 / Compare</span><i /><span>03 / Supply</span></div></div>
        <section className="category-section" aria-labelledby="category-heading"><div className="site-shell"><div className="section-heading section-heading--split"><div><p className="eyebrow"><span>Shop by workflow</span></p><h2 id="category-heading">Less searching. More supplying.</h2></div><p>Open a product record for clinical specifications, then request a quote directly from the item or your cart.</p></div><div className="category-grid">{categoryCards.map((category) => <Link className="category-card" key={category.name} href={category.href}><img src={category.image} alt="" /><div className="category-card__veil" /><span className="category-card__number">{category.number}</span><div className="category-card__content"><span>{category.summary}</span><strong>{category.name}</strong><i>Explore <ArrowRight size={16} /></i></div></Link>)}</div></div></section>
        <div className="route-connector route-connector--reverse" aria-hidden="true"><div className="site-shell route-connector__inner"><span>Workflow map</span><i /><span>Respiratory / Protection / Exam</span><i /><span>Catalog below</span></div></div>
        <section className="catalog-section" id="catalog" aria-labelledby="catalog-heading"><div className="site-shell"><div className="catalog-intro"><div><p className="eyebrow"><span>Catalog / Page 02</span></p><h2 id="catalog-heading">Respiratory protection</h2><p>Open the detail record to compare specifications, then add to cart or request an organizational quote.</p></div><div className="catalog-intro__controls"><button className="filter-mobile-button" onClick={() => setIsFiltersOpen(true)}><SlidersHorizontal size={18} /> Filter & sort</button><label className="sort-select"><ArrowDownUp size={16} /><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Sort: Featured</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option></select><ChevronDown size={16} aria-hidden="true" /></label></div></div><div className="catalog-layout"><aside className="catalog-filter" aria-label="Catalog filters"><div className="filter-heading"><Filter size={17} /> <span>Filter catalog</span></div><div className="filter-group"><p>Product family</p>{["All products", "Respiratory protection"].map((category) => <button className={selectedCategory === category ? "filter-option is-selected" : "filter-option"} key={category} onClick={() => setSelectedCategory(category)}><span>{category}</span>{selectedCategory === category && <Check size={15} />}</button>)}</div><div className="filter-note"><CircleHelp size={17} /><p>Need help locating an item or building a replenishment quote?</p><button onClick={openCartQuote}>Request a bulk quote</button></div></aside><div className="product-area"><p className="product-count">{visibleProducts.length} products shown <span>—</span> Page 2 of 2</p>{visibleProducts.length > 0 ? <div className="product-grid">{visibleProducts.map((product, index) => <article className="product-card" key={product.id}><div className="product-card__image"><span className="product-card__plate">Inventory plate / {String(index + 1).padStart(2, "0")}</span>{product.label && <span className={product.originalPrice ? "product-badge product-badge--sale" : "product-badge"}>{product.label}</span>}<img src={product.image} alt={product.shortName} /><button className="product-card__detail" onClick={() => setQuickViewProduct(product)}>Quick view <ArrowRight size={15} /></button></div><div className="product-card__body"><div className="product-card__metadata"><span>{product.category}</span><span>Line {String(index + 1).padStart(2, "0")}</span></div><h3><Link href={`/products/${product.slug}`}>{product.title}</Link></h3><div className="product-card__bottom"><div className="product-price">{product.currentPrice !== null ? <>{product.originalPrice && <del>{formatCurrency(product.originalPrice)}</del>}<strong>{formatCurrency(product.currentPrice)}</strong></> : <strong className="product-price__request">Request pricing</strong>}</div><button className={product.currentPrice === null ? "add-button add-button--request" : "add-button"} onClick={() => product.currentPrice === null ? openProductQuote(product) : addToCart(product)} aria-label={product.currentPrice === null ? `Request a quote for ${product.title}` : `Add ${product.title} to cart`}><span>{product.currentPrice === null ? "Quote" : "Add"}</span>{product.currentPrice === null ? <FileText size={16} /> : <Plus size={17} />}</button></div></div></article>)}</div> : <div className="no-results"><Search size={26} /><h3>No matching supplies yet</h3><p>Try another term or return to all products.</p><button onClick={() => { setSearchTerm(""); setSelectedCategory("All products"); }}>Clear search</button></div>}<div className="pagination-line"><button onClick={() => toast.info("Catalog page", { description: "This redesign is focused on page 2 of the supplied source catalog." })}>01</button><span className="is-current">02</span><button aria-label="Next page" onClick={() => toast.info("End of catalog", { description: "You are on the latest page in the supplied product list." })}><ArrowRight size={16} /></button></div></div></div></div></section>
        <section className="partner-section" id="partner"><div className="site-shell partner-shell"><div className="partner-index">For purchasing teams / 04</div><div className="partner-copy"><p className="eyebrow"><span>One clear supply line</span></p><h2>Need a steadier way to restock?</h2><p>Build a bulk quote from a product record or any cart line. Share your quantity targets; the Devon team can return availability and organizational pricing.</p><div className="partner-copy__actions"><button className="button button--light" onClick={openCartQuote}>Request a bulk quote <ArrowRight size={18} /></button><a className="text-link" href="tel:+18609451177">Call the supply desk <ChevronRight size={17} /></a></div></div><div className="partner-details"><div><Clock3 size={19} /><span><b>Supply desk</b>Reach us during your procurement window.</span></div><div><Truck size={19} /><span><b>Organizational orders</b>We serve corporate and government partners.</span></div></div></div></section>
      </main>
      <footer className="site-footer"><div className="site-shell footer-main"><a className="brand brand--footer" href="#top"><span className="brand__mark" aria-hidden="true"><img className="brand__generated-symbol" src={brandSymbolImage} alt="" /><i className="brand__tab brand__tab--one" /><i className="brand__tab brand__tab--two" /><i className="brand__tab brand__tab--three" /><i className="brand__tab brand__tab--four" /></span><span className="brand__type"><strong>DEVON</strong><em>SUPPLY</em><small>Medical wholesaler</small></span></a><div className="footer-links"><a href="#catalog">Shop catalog</a><button onClick={openCartQuote}>Request a quote</button><button onClick={showAccountMessage}>Account access</button></div><address>680 Main Street, Suite #206<br />Watertown, CT 06795</address><a className="footer-phone" href="tel:+18609451177">+1 (860) 945-1177</a></div><div className="site-shell footer-bottom"><span>Devon Medical Supply</span><span>Wholesale medical supplies for corporate and government partners.</span></div></footer>

      {(isCartOpen || isMobileMenuOpen || isFiltersOpen) && <button className="screen-scrim" onClick={() => { setIsCartOpen(false); setIsMobileMenuOpen(false); setIsFiltersOpen(false); }} aria-label="Close overlay" />}
      <aside className={isCartOpen ? "cart-drawer is-open" : "cart-drawer"} aria-label="Shopping cart" aria-hidden={!isCartOpen}><div className="drawer-header"><div><p className="eyebrow"><span>Your order</span></p><h2>Cart ({cartCount})</h2></div><button className="drawer-close" onClick={() => setIsCartOpen(false)} aria-label="Close cart"><X size={22} /></button></div><div className="cart-drawer__body">{cartItems.length > 0 ? cartItems.map(({ product, quantity }) => <div className="cart-line" key={product.id}><img src={product.image} alt="" /><div><p>{product.shortName}</p><strong>{product.currentPrice === null ? "Request pricing" : formatCurrency(product.currentPrice)}</strong><div className="quantity-control"><button onClick={() => updateQuantity(product.id, -1)} aria-label={`Reduce ${product.shortName} quantity`}><Minus size={14} /></button><span>{quantity}</span><button onClick={() => updateQuantity(product.id, 1)} aria-label={`Increase ${product.shortName} quantity`}><Plus size={14} /></button></div></div></div>) : <div className="cart-empty"><ShoppingBag size={28} /><h3>Your cart is open.</h3><p>Add items from the catalog to begin an order.</p><button onClick={() => { setIsCartOpen(false); scrollToCatalog(); }}>Browse catalog <ArrowRight size={16} /></button></div>}</div>{cartItems.length > 0 && <div className="cart-drawer__footer"><div><span>Estimated subtotal</span><strong>{formatCurrency(cartTotal)}</strong></div><button className="cart-quote-button" onClick={openCartQuote}><FileText size={17} /> Request bulk quote</button><button className="button button--primary button--full" onClick={() => toast.info("Checkout connection", { description: "A live checkout can be connected when the commerce backend is selected." })}>Continue to checkout <ArrowRight size={18} /></button></div>}</aside>
      <aside className={isMobileMenuOpen ? "mobile-menu is-open" : "mobile-menu"} aria-label="Mobile navigation" aria-hidden={!isMobileMenuOpen}><div className="drawer-header"><span className="eyebrow"><span>Navigation</span></span><button className="drawer-close" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close navigation"><X size={22} /></button></div><nav><a href="#catalog" onClick={scrollToCatalog}>Shop catalog <ArrowRight size={18} /></a><button onClick={() => selectCategory("Respiratory protection")}>Respiratory <ArrowRight size={18} /></button><Link href="/categories/protective-wear">Protective wear <ArrowRight size={18} /></Link><Link href="/categories/exam-supplies">Exam supplies <ArrowRight size={18} /></Link><button onClick={openCartQuote}>Request a bulk quote <ArrowRight size={18} /></button><button onClick={showAccountMessage}>Sign in / Register <ArrowRight size={18} /></button></nav></aside>
      <aside className={isFiltersOpen ? "mobile-filters is-open" : "mobile-filters"} aria-label="Mobile catalog filters" aria-hidden={!isFiltersOpen}><div className="drawer-header"><div><p className="eyebrow"><span>Catalog tools</span></p><h2>Filter & sort</h2></div><button className="drawer-close" onClick={() => setIsFiltersOpen(false)} aria-label="Close filters"><X size={22} /></button></div><div className="mobile-filters__body"><p className="mobile-filter-label">Product family</p>{["All products", "Respiratory protection"].map((category) => <button key={category} className={selectedCategory === category ? "mobile-filter-option is-selected" : "mobile-filter-option"} onClick={() => setSelectedCategory(category)}>{category}{selectedCategory === category && <Check size={17} />}</button>)}<p className="mobile-filter-label">Sort order</p><div className="mobile-sort-options">{[{ value: "featured", label: "Featured" }, { value: "price-low", label: "Price: Low to high" }, { value: "price-high", label: "Price: High to low" }].map((option) => <button key={option.value} className={sort === option.value ? "is-selected" : ""} onClick={() => setSort(option.value)}>{option.label}{sort === option.value && <Check size={17} />}</button>)}</div><button className="button button--primary button--full" onClick={() => setIsFiltersOpen(false)}>Show {visibleProducts.length} products <ArrowRight size={18} /></button></div></aside>
      <QuickViewDialog product={quickViewProduct} onOpenChange={(open) => !open && setQuickViewProduct(null)} onAddToCart={addToCart} onRequestQuote={openProductQuote} />
      <QuoteDialog open={isQuoteOpen} onOpenChange={setIsQuoteOpen} source={quoteSource} initialLines={quoteLines} />
    </div>
  );
}
