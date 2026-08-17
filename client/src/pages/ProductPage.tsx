import { QuoteDialog, type QuoteLine } from "@/components/QuoteDialog";
import { useCart } from "@/contexts/CartContext";
import { brandSymbolImage, formatCurrency, getCategoryHref, getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Minus, PackageCheck, Plus, ShieldCheck, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Link, useRoute } from "wouter";

export default function ProductPage() {
  const [, params] = useRoute("/products/:slug");
  const product = params?.slug ? getProductBySlug(params.slug) : undefined;
  const relatedProducts = product ? getRelatedProducts(product.slug) : [];
  const categoryHref = product ? getCategoryHref(product.category) : "/";
  const { cartCount, addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteLines, setQuoteLines] = useState<QuoteLine[]>([]);

  useEffect(() => setQuantity(1), [product?.id]);

  if (!product) {
    return <main className="product-missing"><Link href="/">Return to the catalog <ArrowLeft size={17} /></Link><h1>Product record not found.</h1></main>;
  }

  const requestQuote = () => {
    setQuoteLines([{ product, quantity }]);
    setIsQuoteOpen(true);
  };
  const addProduct = () => {
    addItem(product, quantity);
    toast.success(`${quantity} ${product.shortName} ${quantity === 1 ? "added" : "added"}`, { description: "Your order cart is ready on the catalog page." });
  };

  return (
    <div className="product-page">
      <div className="service-ledger"><div className="site-shell service-ledger__inner"><p><span className="service-ledger__dot" /> Detailed supply record / organization ordering</p><a href="tel:+18609451177">+1 (860) 945-1177</a></div></div>
      <header className="site-header">
        <div className="site-shell header-main">
          <Link href="/" className="brand" aria-label="Devon Supply home"><span className="brand__mark" aria-hidden="true"><img className="brand__generated-symbol" src={brandSymbolImage} alt="" /><i className="brand__tab brand__tab--one" /><i className="brand__tab brand__tab--two" /><i className="brand__tab brand__tab--three" /><i className="brand__tab brand__tab--four" /></span><span className="brand__type"><strong>DEVON</strong><em>SUPPLY</em><small>Medical wholesaler</small></span></Link>
          <nav className="desktop-nav" aria-label="Product navigation"><Link href="/">Shop catalog</Link><a href="#specifications">Specifications</a><a href="#related">Related items</a></nav>
          <Link className="cart-trigger" href="/#catalog"><ShoppingBag size={20} /><span className="cart-trigger__label">Cart</span>{cartCount > 0 && <span className="cart-trigger__count">{cartCount}</span>}</Link>
        </div>
      </header>
      <main>
        <div className="site-shell product-breadcrumb"><Link href={categoryHref}><ArrowLeft size={16} /> {product.category}</Link><span>/</span><span>{product.shortName}</span></div>
        <section className="site-shell product-record">
          <div className="product-record__visual"><span className="inventory-stamp">Clinical record / {String(product.id).slice(-2)}</span><img src={product.detailImage} alt={product.shortName} /></div>
          <div className="product-record__summary">
            <p className="eyebrow"><span>{product.category}</span></p>
            <h1>{product.title}</h1>
            <p className="product-record__availability"><span /><strong>{product.availability}</strong></p>
            <p className="product-record__overview">{product.overview}</p>
            <div className="product-record__pricing">
              <div>{product.originalPrice && <del>{formatCurrency(product.originalPrice)}</del>}<strong>{product.currentPrice === null ? "Request pricing" : formatCurrency(product.currentPrice)}</strong></div>
              <span>{product.currentPrice === null ? "Quantity-led organizational pricing" : "Listed catalog price"}</span>
            </div>
            <div className="product-record__order-controls">
              <div className="quantity-control quantity-control--large"><button onClick={() => setQuantity((current) => Math.max(1, current - 1))} aria-label="Reduce quantity"><Minus size={17} /></button><span>{quantity}</span><button onClick={() => setQuantity((current) => current + 1)} aria-label="Increase quantity"><Plus size={17} /></button></div>
              {product.currentPrice === null ? <button className="button button--primary" onClick={requestQuote}>Request a quote <ArrowRight size={18} /></button> : <button className="button button--primary" onClick={addProduct}>Add to cart <Plus size={18} /></button>}
            </div>
            <button className="product-record__quote-link" onClick={requestQuote}>Buying for a team? Request a bulk quote <ArrowRight size={17} /></button>
            <a className="product-record__manufacturer" href={product.manufacturerUrl} target="_blank" rel="noreferrer">Open manufacturer reference <ExternalLink size={15} /></a>
          </div>
        </section>
        <section className="product-record__service"><div className="site-shell"><div><PackageCheck size={19} /><span><b>Inventory-minded ordering</b>Use quantity, record, and quote controls without leaving the buying flow.</span></div><div><ShieldCheck size={19} /><span><b>Selection discipline</b>Confirm current manufacturer documents and organization policies before ordering.</span></div></div></section>
        <section className="site-shell detail-grid" id="specifications">
          <div className="detail-grid__lead"><p className="eyebrow"><span>Clinical specifications</span></p><h2>What the record tells your purchasing team.</h2><p>{product.useCase}</p></div>
          <div className="specification-sheet">{product.specifications.map((specification, index) => <div className="specification-row" key={specification.label}><span>{String(index + 1).padStart(2, "0")}</span><strong>{specification.label}</strong><p>{specification.value}</p></div>)}</div>
        </section>
        <section className="site-shell procurement-note"><Check size={18} /><div><strong>Procurement note</strong><p>{product.procurementNote}</p></div></section>
        <section className="related-section" id="related"><div className="site-shell"><div className="section-heading section-heading--split"><div><p className="eyebrow"><span>Related items</span></p><h2>Continue the comparison.</h2></div><p>Open another clinical record or return to the catalog to build an order.</p></div><div className="related-grid">{relatedProducts.map((related) => <article className="related-card" key={related.id}><img src={related.image} alt={related.shortName} /><div><span>{related.detail}</span><h3>{related.shortName}</h3><p>{related.currentPrice === null ? "Request pricing" : formatCurrency(related.currentPrice)}</p><Link href={`/products/${related.slug}`}>Open record <ArrowRight size={16} /></Link></div></article>)}</div></div></section>
      </main>
      <QuoteDialog open={isQuoteOpen} onOpenChange={setIsQuoteOpen} source="product" initialLines={quoteLines} />
    </div>
  );
}
