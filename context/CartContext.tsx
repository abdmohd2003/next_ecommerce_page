import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { Product } from "@/data/products";

export type CartItem = { product: Product; quantity: number };

type CartState = { items: CartItem[] };
type Action =
  | { type: "ADD"; product: Product; quantity?: number }
  | { type: "REMOVE_ONE"; productId: string }
  | { type: "REMOVE_ALL"; productId: string };

function cartReducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((i) => i.product.id === action.product.id);
      const qty = action.quantity ?? 1;
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === action.product.id
              ? { ...i, quantity: i.quantity + qty }
              : i
          ),
        };
      }
      return { items: [...state.items, { product: action.product, quantity: qty }] };
    }
    case "REMOVE_ONE": {
      return {
        items: state.items
          .map((i) =>
            i.product.id === action.productId
              ? { ...i, quantity: i.quantity - 1 }
              : i
          )
          .filter((i) => i.quantity > 0),
      };
    }
    case "REMOVE_ALL":
      return {
        items: state.items.filter((i) => i.product.id !== action.productId),
      };
    default:
      return state;
  }
}

const CartContext = createContext<{
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeOne: (productId: string) => void;
  removeAll: (productId: string) => void;
  totalItems: number;
  totalPrice: number;
} | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const addToCart = (product: Product, quantity = 1) =>
    dispatch({ type: "ADD", product, quantity });
  const removeOne = (productId: string) =>
    dispatch({ type: "REMOVE_ONE", productId });
  const removeAll = (productId: string) =>
    dispatch({ type: "REMOVE_ALL", productId });
  const totalItems = state.items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = state.items.reduce(
    (s, i) => s + i.product.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addToCart,
        removeOne,
        removeAll,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
