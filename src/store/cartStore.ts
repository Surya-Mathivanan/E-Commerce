import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";
import * as db from "@/services/supabase";

interface LocalCartItem {
  product: Product;
  quantity: number;
}

interface CartStore {
  items: LocalCartItem[];
  // Local (guest) cart actions
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearLocalCart: () => void;
  // Supabase-synced actions (for authenticated users)
  syncFromSupabase: (userId: string) => Promise<void>;
  addToSupabaseCart: (userId: string, product: Product, quantity?: number) => Promise<void>;
  removeFromSupabaseCart: (userId: string, cartItemId: string, productId: string) => Promise<void>;
  updateSupabaseQty: (userId: string, cartItemId: string, productId: string, quantity: number) => Promise<void>;
  clearSupabaseCart: (userId: string) => Promise<void>;
  // Computed
  totalItems: () => number;
  totalAmount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, { product, quantity }] };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, quantity } : i
          ),
        }));
      },

      clearLocalCart: () => set({ items: [] }),

      syncFromSupabase: async (userId) => {
        const cartItems: CartItem[] = await db.getCart(userId);
        set({
          items: cartItems.map((ci) => ({
            product: ci.product,
            quantity: ci.quantity,
          })),
        });
      },

      addToSupabaseCart: async (userId, product, quantity = 1) => {
        await db.addToCart(userId, product.id, quantity);
        get().addItem(product, quantity);
      },

      removeFromSupabaseCart: async (userId, cartItemId, productId) => {
        await db.removeFromCart(cartItemId);
        get().removeItem(productId);
      },

      updateSupabaseQty: async (userId, cartItemId, productId, quantity) => {
        await db.updateCartQty(cartItemId, quantity);
        get().updateQuantity(productId, quantity);
      },

      clearSupabaseCart: async (userId) => {
        await db.clearCart(userId);
        set({ items: [] });
      },

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      totalAmount: () =>
        get().items.reduce(
          (sum, i) =>
            sum + (i.product.discount_price ?? i.product.price) * i.quantity,
          0
        ),
    }),
    {
      name: "hop-cart",
      // Don't persist cart for users — sync from Supabase instead
      partialize: (state) => ({ items: state.items }),
    }
  )
);
