import { productCatalog, type CatalogProduct } from "@/lib/catalog";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type CartState = Record<number, number>;

type CartContextValue = {
  cart: CartState;
  cartItems: Array<{ product: CatalogProduct; quantity: number }>;
  cartCount: number;
  cartTotal: number;
  addItem: (product: CatalogProduct, quantity?: number) => void;
  updateQuantity: (productId: number, change: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "devon-supply-cart";

function readStoredCart(): CartState {
  try {
    const value = window.sessionStorage.getItem(storageKey);
    return value ? JSON.parse(value) : {};
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(readStoredCart);

  useEffect(() => {
    window.sessionStorage.setItem(storageKey, JSON.stringify(cart));
  }, [cart]);

  const value = useMemo<CartContextValue>(() => {
    const cartItems = productCatalog.flatMap((product) => {
      const quantity = cart[product.id] ?? 0;
      return quantity > 0 ? [{ product, quantity }] : [];
    });
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const cartTotal = cartItems.reduce(
      (total, item) => total + (item.product.currentPrice ?? 0) * item.quantity,
      0,
    );

    return {
      cart,
      cartItems,
      cartCount,
      cartTotal,
      addItem: (product, quantity = 1) => {
        setCart((current) => ({
          ...current,
          [product.id]: (current[product.id] ?? 0) + Math.max(1, quantity),
        }));
      },
      updateQuantity: (productId, change) => {
        setCart((current) => {
          const nextQuantity = (current[productId] ?? 0) + change;
          if (nextQuantity <= 0) {
            const { [productId]: _removed, ...remaining } = current;
            return remaining;
          }
          return { ...current, [productId]: nextQuantity };
        });
      },
    };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
