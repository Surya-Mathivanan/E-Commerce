import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "./useAuth";
import * as db from "@/services/supabase";
import type { WishlistItem } from "@/types";

export function useWishlist() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const wishlistQuery = useQuery<WishlistItem[]>({
    queryKey: ["wishlist", user?.id],
    queryFn: () => db.getWishlist(user!.id),
    enabled: !!user,
  });

  const addMutation = useMutation({
    mutationFn: (productId: string) => db.addToWishlist(user!.id, productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist", user?.id] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (productId: string) => db.removeFromWishlist(user!.id, productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist", user?.id] });
    },
  });

  const items = wishlistQuery.data ?? [];
  const wishlistProductIds = new Set(items.map((i) => i.product_id));

  const isInWishlist = (productId: string) => wishlistProductIds.has(productId);

  const toggleWishlist = async (productId: string) => {
    if (isInWishlist(productId)) {
      await removeMutation.mutateAsync(productId);
    } else {
      await addMutation.mutateAsync(productId);
    }
  };

  return {
    items,
    isLoading: wishlistQuery.isLoading,
    wishlistCount: items.length,
    isInWishlist,
    toggleWishlist,
    addToWishlist: addMutation.mutateAsync,
    removeFromWishlist: removeMutation.mutateAsync,
    isToggling: addMutation.isPending || removeMutation.isPending,
  };
}
