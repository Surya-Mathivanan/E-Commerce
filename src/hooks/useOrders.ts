import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "./useAuth";
import * as db from "@/services/supabase";
import type { OrderWithItems } from "@/types";

export function useOrders() {
  const { user } = useAuth();

  return useQuery<OrderWithItems[]>({
    queryKey: ["orders", user?.id],
    queryFn: () => db.getUserOrders(user!.id),
    enabled: !!user,
  });
}

export function useAdminOrders() {
  return useQuery<OrderWithItems[]>({
    queryKey: ["admin-orders"],
    queryFn: () => db.getAllOrders(),
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ orderId, status }: { orderId: string; status: string }) =>
      db.updateOrderStatus(orderId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
    },
  });
}

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => db.getDashboardStats(),
  });
}
