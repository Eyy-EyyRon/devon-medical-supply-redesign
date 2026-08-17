import { QuickViewDialog } from "@/components/QuickViewDialog";
import { QuoteDialog, type QuoteLine } from "@/components/QuoteDialog";
import { useCart } from "@/contexts/CartContext";
import {
  brandSymbolImage,
  categoryLandingData,
  formatCurrency,
  getCategoryProducts,
  type CatalogProduct,
  type CategoryLandingSlug,
} from "@/lib/catalog";
import {
  ArrowDownUp,
  ArrowRight,
  Check,
  FileText,
  Filter,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Link, useRoute } from "wouter";

export default function CategoryPage() {
  const [, params] = useRoute("/categories/:categorySlug");
  const slug = params?.categorySlug as CategoryLandingSlug | undefined;
  const category = slug ? categoryLandingData[slug] : undefined;
  const { cart, cartCount, addItem } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [sort, setSort] = useState("featured");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [quickViewProduct, setQuickViewProduct] = useState<CatalogProduct | null>(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteLines, setQuoteLines] = useState<QuoteLine[]>([]);

  const products = category ? getCategoryProducts(category.category) : [];
  const visibleProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesSearch = !query || [product.title, product.detail, product.shortName].join(" ").toLowerCase().includes(query);
      const matchesFilters = category?.filters.every((filter) => !filters[filter.key] || product.filterAttributes?.[filter.key] === filters[filter.key]);
      return matchesSearch && matchesFilters;
    });
    if (sort === "price-low") return [...filtered].sort((a, b) => (a.currentPrice ?? Number.MAX_VALUE) - (b.currentPrice ?? Number.MAX_VALUE));
    if (sort === "price-high") return [...filtered].sort((a, b) => (b.currentPrice ?? -1) - (a.currentPrice ?? -1));
    return filtered;
  }, [category, filters, products, searchTerm, sort]);

  if (!category) {
    return <main className="product-missing"><Link href="/">Return to the catalog <ArrowRight size={17} /></Link><h1>Category record not found.</h1></main>;
  }

  const updateFilter = (key: string, value: string) => {
    setFilters((current) => {
      const next = { ...current };
      if (!value) delete next[key];
      else next[key] = value;
      return next;
    });
  };

  const addToCart = (product: CatalogProduct, quantity = 1) => {
    if (product.currentPrice === null) {
      requestQuote(product, quantity);
      return;
    }
    addItem(product, quantity);
    toast.success(`${product.shortName} added`, { description: "Your category cart is ready for an organizational quote." });
  };

  const requestQuote = (product: CatalogProduct, quantity = 1) => {
    setQuickViewProduct(null);
    setQuoteLines([{ product, quantity: cart[product.id] ?? quantity }]);
    setIsQuoteOpen(true);
  };

  return (
    <div className="category-page min-h-screen overflow-x-hidden bg-[#f7f5f0] text-[#14243c]">
      <div className="service-ledger"><div className="site-shell service-ledger__inner"><p><span className="service-ledger__dot" /> Category desk / organized clinical replenishment</p><a href="tel:+18609451177">+1 (860) 945-1177</a></div></div>
      <header className="site-header"><div className="site-shell header-main">
        <Link href="/" className="brand" aria-label="Devon Supply home"><span className="brand__mark" aria-hidden="true"><img className="brand__generated-symbol" src={brandSymbolImage} alt="" /><i className="brand__tab brand__tab--one" /><i className="brand__tab brand__tab--two" /><i className="brand__tab brand__tab--three" /><i className="brand__tab brand__tab--four" /></span><span className="brand__type"><strong>DEVON</strong><em>SUPPLY</em><small>Medical wholesaler</small></span></Link>
        <nav className="desktop-nav" aria-label="Category navigation"><Link href="/">Shop</Link><Link href="/categories/protective-wear" className={slug === "protective-wear" ? "is-active" : ""}>Protective wear</Link><Link href="/categories/exam-supplies" className={slug === "exam-supplies" ? "is-active" : ""}>Exam supplies</Link><a href="#category-catalog">Category filter</a></nav>
        <Link className="cart-trigger" href="/#catalog" aria-label={`Open cart with ${cartCount} items`}><ShoppingBag size={20} /><span className="cart-trigger__label">Cart</span>{cartCount > 0 && <span className="cart-trigger__count">{cartCount}</span>}</Link>
      </div></header>
      <main>
        <section className="category-hero"><div className="site-shell category-hero__shell"><div className="category-hero__copy"><p className="eyebrow"><span>{category.index} / Category desk</span></p><h1>{category.headline} <i>{category.emphasis}</i></h1><p>{category.description}</p><div className="category-hero__actions"><a className="button button--primary" href="#category-catalog">Browse the category <ArrowRight size={18} /></a><Link className="button button--quiet" href="/">Return to main catalog <ArrowRight size={18} /></Link></div><div className="category-hero__metadata"><span>{category.metric}</span><span>{category.procurementCue}</span></div></div><div className="category-hero__visual"><img src={category.heroImage} alt={category.heroAlt} /><span className="category-hero__stamp">Supply line / {category.index}</span></div></div></section>
        <section className="category-assurance"><div className="site-shell category-assurance__inner"><div><ShieldCheck size={19} /><span><b>{category.assurances[0].label}</b>{category.assurances[0].detail}</span></div><div><PackageCheck size={19} /><span><b>{category.assurances[1].label}</b>{category.assurances[1].detail}</span></div><div><FileText size={19} /><span><b>{category.assurances[2].label}</b>{category.assurances[2].detail}</span></div></div></section>
        <section className="category-catalog" id="category-catalog"><div className="site-shell"><div className="category-catalog__intro"><div><p className="eyebrow"><span>Specialized category filter</span></p><h2>{category.title}, organized by the details teams actually compare.</h2><p>{category.filterDescription}</p></div><div className="category-catalog__status"><strong>{visibleProducts.length}</strong><span>of {products.length} records shown</span></div></div><div className="category-catalog__layout"><aside className="category-filter-sheet" aria-label={`${category.title} filters`}><div className="category-filter-sheet__heading"><Filter size={17} /><span>Filter this supply line</span></div>{category.filters.map((filter) => <div className="category-filter-group" key={filter.key}><p>{filter.label}</p><button className={!filters[filter.key] ? "is-selected" : ""} onClick={() => updateFilter(filter.key, "")}><span>All {filter.shortLabel}</span>{!filters[filter.key] && <Check size={15} />}</button>{filter.options.map((option) => <button key={option} className={filters[filter.key] === option ? "is-selected" : ""} onClick={() => updateFilter(filter.key, option)}><span>{option}</span>{filters[filter.key] === option && <Check size={15} />}</button>)}</div>)}<button className="category-filter-reset" onClick={() => { setFilters({}); setSearchTerm(""); }}>Clear category filters</button></aside><div className="category-product-area"><div className="category-toolbar"><label className="category-search"><Search size={17} /><input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder={`Search ${category.title.toLowerCase()}`} aria-label={`Search ${category.title}`} /></label><label className="sort-select"><ArrowDownUp size={16} /><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Sort: Featured</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option></select></label></div><div className="category-active-filters"><span>Filter logic:</span>{category.filters.map((filter) => <button className={filters[filter.key] ? "is-active" : ""} key={filter.key} onClick={() => updateFilter(filter.key, "")}>{filter.label}{filters[filter.key] ? `: ${filters[filter.key]}` : ""}</button>)}</div>{visibleProducts.length ? <div className="category-product-grid">{visibleProducts.map((product, index) => <article className="product-card category-product-card" key={product.id}><div className="product-card__image"><span className="product-card__plate">Category record / {String(index + 1).padStart(2, "0")}</span>{product.label && <span className={product.currentPrice === null ? "product-badge" : "product-badge product-badge--sale"}>{product.label}</span>}<img src={product.image} alt={product.shortName} /><button className="product-card__detail" onClick={() => setQuickViewProduct(product)}>Quick view <ArrowRight size={15} /></button></div><div className="product-card__body"><div className="product-card__metadata"><span>{product.filterAttributes?.[category.filters[0].key] ?? product.category}</span><span>{product.detail}</span></div><h3><Link href={`/products/${product.slug}`}>{product.title}</Link></h3><div className="category-product-card__tags">{category.filters.slice(1).map((filter) => <span key={filter.key}>{product.filterAttributes?.[filter.key]}</span>)}</div><div className="product-card__bottom"><div className="product-price"><strong>{product.currentPrice === null ? "Request pricing" : formatCurrency(product.currentPrice)}</strong></div><button className={product.currentPrice === null ? "add-button add-button--request" : "add-button"} onClick={() => product.currentPrice === null ? requestQuote(product) : addToCart(product)} aria-label={product.currentPrice === null ? `Request a quote for ${product.title}` : `Add ${product.title} to cart`}><span>{product.currentPrice === null ? "Quote" : "Add"}</span>{product.currentPrice === null ? <FileText size={16} /> : <Plus size={17} />}</button></div></div></article>)}</div> : <div className="category-no-results"><Search size={27} /><h3>No records match this supply brief.</h3><p>Clear a filter or return to the full category line.</p><button onClick={() => { setFilters({}); setSearchTerm(""); }}>Reset filters <ArrowRight size={16} /></button></div>}</div></div></div></section>
        <section className="category-quote-band"><div className="site-shell"><div><p className="eyebrow"><span>Order desk / quantity-led purchasing</span></p><h2>Need more than one of these records?</h2><p>Add direct-order items to your cart, or open any item to request availability and organizational pricing.</p></div><Link className="button button--light" href="/#catalog">Open order cart <ArrowRight size={18} /></Link></div></section>
      </main>
      <footer className="site-footer"><div className="site-shell footer-main"><Link className="brand brand--footer" href="/"><span className="brand__mark" aria-hidden="true"><img className="brand__generated-symbol" src={brandSymbolImage} alt="" /><i className="brand__tab brand__tab--one" /><i className="brand__tab brand__tab--two" /><i className="brand__tab brand__tab--three" /><i className="brand__tab brand__tab--four" /></span><span className="brand__type"><strong>DEVON</strong><em>SUPPLY</em><small>Medical wholesaler</small></span></Link><div className="footer-links"><Link href="/">Shop catalog</Link><Link href="/categories/protective-wear">Protective wear</Link><Link href="/categories/exam-supplies">Exam supplies</Link></div><address>680 Main Street, Suite #206<br />Watertown, CT 06795</address><a className="footer-phone" href="tel:+18609451177">+1 (860) 945-1177</a></div><div className="site-shell footer-bottom"><span>Devon Medical Supply</span><span>Organized supply records for clinical procurement teams.</span></div></footer>
      <QuickViewDialog product={quickViewProduct} onOpenChange={(open) => !open && setQuickViewProduct(null)} onAddToCart={addToCart} onRequestQuote={requestQuote} />
      <QuoteDialog open={isQuoteOpen} onOpenChange={setIsQuoteOpen} source="product" initialLines={quoteLines} />
    </div>
  );
}
