import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "./useAuth";
import * as db from "@/services/supabase";
import { useCartStore } from "@/store/cartStore";
import type { CartItem, Product } from "@/types";

export function useCart() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const store = useCartStore();

  const cartQuery = useQuery<CartItem[]>({
    queryKey: ["cart", user?.id],
    queryFn: () => db.getCart(user!.id),
    enabled: !!user,
  });

  const addToCartMutation = useMutation({
    mutationFn: ({ product, quantity }: { product: Product; quantity?: number }) =>
      db.addToCart(user!.id, product.id, quantity ?? 1),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
    },
  });

  const removeFromCartMutation = useMutation({
    mutationFn: (cartItemId: string) => db.removeFromCart(cartItemId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
    },
  });

  const updateQtyMutation = useMutation({
    mutationFn: ({ cartItemId, quantity }: { cartItemId: string; quantity: number }) =>
      db.updateCartQty(cartItemId, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: () => db.clearCart(user!.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
      store.clearLocalCart();
    },
  });

  const items = cartQuery.data ?? [];
  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = items.reduce(
    (sum, i) => sum + (i.product.discount_price ?? i.product.price) * i.quantity,
    0
  );

  return {
    items,
    isLoading: cartQuery.isLoading,
    cartCount,
    cartTotal,
    addToCart: addToCartMutation.mutateAsync,
    removeFromCart: removeFromCartMutation.mutateAsync,
    updateQty: updateQtyMutation.mutateAsync,
    clearCart: clearCartMutation.mutateAsync,
    isAdding: addToCartMutation.isPending,
  };
}
