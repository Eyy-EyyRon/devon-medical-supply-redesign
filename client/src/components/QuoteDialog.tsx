import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import type { CatalogProduct } from "@/lib/catalog";
import { ArrowRight, Minus, Plus, Send } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

export type QuoteLine = {
  product: CatalogProduct;
  quantity: number;
};

type QuoteDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  source: "product" | "cart";
  initialLines: QuoteLine[];
};

const emptyContact = { companyName: "", contactName: "", email: "", phone: "", notes: "" };

export function QuoteDialog({ open, onOpenChange, source, initialLines }: QuoteDialogProps) {
  const [lines, setLines] = useState<QuoteLine[]>(initialLines);
  const [contact, setContact] = useState(emptyContact);
  const quoteMutation = trpc.quotes.request.useMutation({
    onSuccess: () => {
      toast.success("Quote request received", { description: "The Devon supply desk will review your requested quantities." });
      onOpenChange(false);
      setContact(emptyContact);
    },
    onError: () => {
      toast.error("We could not submit the request", { description: "Please review the form and try again, or call the supply desk." });
    },
  });

  useEffect(() => {
    if (open) setLines(initialLines);
  }, [open, initialLines]);

  const lineCount = useMemo(() => lines.reduce((total, line) => total + line.quantity, 0), [lines]);

  const adjustLine = (productId: number, change: number) => {
    setLines((current) => current.map((line) => line.product.id === productId
      ? { ...line, quantity: Math.max(1, line.quantity + change) }
      : line,
    ));
  };

  const submitQuote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    quoteMutation.mutate({
      source,
      companyName: contact.companyName,
      contactName: contact.contactName,
      email: contact.email,
      phone: contact.phone || undefined,
      notes: contact.notes || undefined,
      productLines: lines.map((line) => ({
        productId: line.product.id,
        productName: line.product.shortName,
        quantity: line.quantity,
      })),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="quote-dialog" showCloseButton>
        <div className="quote-dialog__lead">
          <p className="eyebrow"><span>Supply desk</span></p>
          <DialogTitle>Build a bulk-order quote.</DialogTitle>
          <DialogDescription>Share your order context and target quantities. A Devon team member can return availability, lead time, and organizational pricing.</DialogDescription>
        </div>
        <form className="quote-form" onSubmit={submitQuote}>
          <div className="quote-form__lines">
            <div className="quote-form__section-title"><span>Requested lines</span><strong>{lineCount} units</strong></div>
            {lines.map((line) => (
              <div className="quote-line" key={line.product.id}>
                <img src={line.product.image} alt="" />
                <div><strong>{line.product.shortName}</strong><span>{line.product.availability}</span></div>
                <div className="quantity-control">
                  <button type="button" onClick={() => adjustLine(line.product.id, -1)} aria-label={`Reduce ${line.product.shortName} quantity`}><Minus size={14} /></button>
                  <span>{line.quantity}</span>
                  <button type="button" onClick={() => adjustLine(line.product.id, 1)} aria-label={`Increase ${line.product.shortName} quantity`}><Plus size={14} /></button>
                </div>
              </div>
            ))}
          </div>
          <div className="quote-form__fields">
            <label>Organization<Input value={contact.companyName} onChange={(event) => setContact((current) => ({ ...current, companyName: event.target.value }))} required placeholder="Organization name" /></label>
            <label>Contact name<Input value={contact.contactName} onChange={(event) => setContact((current) => ({ ...current, contactName: event.target.value }))} required placeholder="Full name" /></label>
            <label>Email<Input type="email" value={contact.email} onChange={(event) => setContact((current) => ({ ...current, email: event.target.value }))} required placeholder="name@organization.com" /></label>
            <label>Phone <span>Optional</span><Input type="tel" value={contact.phone} onChange={(event) => setContact((current) => ({ ...current, phone: event.target.value }))} placeholder="(860) 555-0100" /></label>
            <label className="quote-form__full">Order notes <span>Optional</span><Textarea value={contact.notes} onChange={(event) => setContact((current) => ({ ...current, notes: event.target.value }))} placeholder="Delivery timing, PO requirements, packaging preferences, or substitution guidance." /></label>
          </div>
          <div className="quote-form__footer">
            <p>Submitting this form requests a quote; it does not create an order.</p>
            <button className="button button--primary" type="submit" disabled={quoteMutation.isPending}>{quoteMutation.isPending ? "Sending request…" : <>Send quote request <Send size={17} /></>}</button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
