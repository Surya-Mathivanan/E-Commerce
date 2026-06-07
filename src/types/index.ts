import type { Database } from "@/supabase/types";

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Product = Database["public"]["Tables"]["products"]["Row"];
export type WishlistRow = Database["public"]["Tables"]["wishlist"]["Row"];
export type CartRow = Database["public"]["Tables"]["cart"]["Row"];
export type Order = Database["public"]["Tables"]["orders"]["Row"];
export type OrderItem = Database["public"]["Tables"]["order_items"]["Row"];

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  created_at: string;
  product: Product;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
  product: Product;
}

export interface OrderWithItems extends Order {
  order_items: (OrderItem & { product: Product | null })[];
}

export interface DashboardStats {
  total_revenue: number;
  total_orders: number;
  pending_orders: number;
  delivered_orders: number;
  monthly_revenue: { month: string; revenue: number }[];
  orders_by_status: { status: string; count: number }[];
  daily_orders: { date: string; count: number }[];
}

export interface ShippingDetails {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export type OrderStatus =
  | "placed"
  | "packed"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "pending" | "paid" | "failed";
