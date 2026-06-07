import { useQuery } from "@tanstack/react-query";
import * as db from "@/services/supabase";
import type { Product } from "@/types";

export function useProducts(filters?: {
  category?: string;
  search?: string;
  active_only?: boolean;
}) {
  return useQuery<Product[]>({
    queryKey: ["products", filters],
    queryFn: () => db.getProducts(filters),
  });
}

export function useFeaturedProducts() {
  return useQuery({
    queryKey: ["products", "featured"],
    queryFn: () => db.getFeaturedProducts(),
  });
}

export function useProduct(id: string | undefined) {
  return useQuery<Product | null>({
    queryKey: ["product", id],
    queryFn: () => db.getProductById(id!),
    enabled: !!id,
  });
}

export function useRelatedProducts(category: string | undefined, excludeId: string | undefined) {
  return useQuery<Product[]>({
    queryKey: ["products", "related", category, excludeId],
    queryFn: () => db.getRelatedProducts(category!, excludeId!),
    enabled: !!category && !!excludeId,
  });
}
