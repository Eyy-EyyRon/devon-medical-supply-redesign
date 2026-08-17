import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatCurrency, type CatalogProduct } from "@/lib/catalog";
import { ArrowRight, ExternalLink, Minus, Plus, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

type QuickViewDialogProps = {
  product: CatalogProduct | null;
  onOpenChange: (open: boolean) => void;
  onAddToCart: (product: CatalogProduct, quantity: number) => void;
  onRequestQuote: (product: CatalogProduct, quantity: number) => void;
};

export function QuickViewDialog({
  product,
  onOpenChange,
  onAddToCart,
  onRequestQuote,
}: QuickViewDialogProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  if (!product) return null;

  const isRequestOnly = product.currentPrice === null;

  return (
    <Dialog open={Boolean(product)} onOpenChange={onOpenChange}>
      <DialogContent className="quick-view-dialog" showCloseButton>
        <div className="quick-view-dialog__image">
          <span className="inventory-stamp">Product record / {String(product.id).slice(-2)}</span>
          <img src={product.detailImage} alt={product.shortName} />
        </div>
        <div className="quick-view-dialog__copy">
          <p className="eyebrow"><span>Quick view</span></p>
          <DialogTitle>{product.shortName}</DialogTitle>
          <DialogDescription>{product.detail}</DialogDescription>
          <p className="quick-view-dialog__overview">{product.overview}</p>
          <div className="quick-view-dialog__meta">
            <span><ShieldCheck size={16} /> {product.availability}</span>
            <a href={product.manufacturerUrl} target="_blank" rel="noreferrer">Manufacturer information <ExternalLink size={13} /></a>
          </div>
          <div className="quick-view-dialog__buy">
            <div className="quick-view-dialog__price">
              {product.originalPrice && <del>{formatCurrency(product.originalPrice)}</del>}
              <strong>{isRequestOnly ? "Quote required" : formatCurrency(product.currentPrice ?? 0)}</strong>
            </div>
            <div className="quantity-control quantity-control--large" aria-label="Select quantity">
              <button onClick={() => setQuantity((current) => Math.max(1, current - 1))} aria-label="Reduce quantity"><Minus size={16} /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((current) => current + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
            </div>
          </div>
          <div className="quick-view-dialog__actions">
            {isRequestOnly ? (
              <button className="button button--primary" onClick={() => onRequestQuote(product, quantity)}>Request bulk quote <ArrowRight size={18} /></button>
            ) : (
              <button className="button button--primary" onClick={() => { onAddToCart(product, quantity); onOpenChange(false); }}>Add {quantity} to cart <Plus size={18} /></button>
            )}
            <Link href={`/products/${product.slug}`} className="button button--quiet" onClick={() => onOpenChange(false)}>Full product record <ArrowRight size={18} /></Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
