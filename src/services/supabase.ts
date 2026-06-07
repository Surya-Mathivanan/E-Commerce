import { supabase, supabaseAdmin } from "@/supabase/client";
import type { Product, Profile, CartItem, WishlistItem, OrderWithItems, DashboardStats } from "@/types";
import { subDays, format } from "date-fns";

// ─── Products ─────────────────────────────────────────────────────────────────

export async function getProducts(filters?: {
  category?: string;
  search?: string;
  active_only?: boolean;
}): Promise<Product[]> {
  let query = supabase.from("products").select("*").order("created_at", { ascending: false });

  if (filters?.active_only) query = query.eq("is_active", true);
  if (filters?.category) query = query.eq("category", filters.category);
  if (filters?.search) {
    query = query.or(
      `title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`
    );
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function getFeaturedProducts(): Promise<{
  trending: Product[];
  best_sellers: Product[];
}> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) throw error;
  const products = data ?? [];
  return {
    trending: products.slice(0, 8),
    best_sellers: products.slice(8, 16),
  };
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;
  return data;
}

export async function getRelatedProducts(category: string, excludeId: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("category", category)
    .eq("is_active", true)
    .neq("id", excludeId)
    .limit(4);
  if (error) throw error;
  return data ?? [];
}

// Admin product CRUD
export async function createProduct(data: Omit<Product, "id" | "created_at">): Promise<Product> {
  const { data: product, error } = await supabaseAdmin
    .from("products")
    .insert(data)
    .select()
    .single();
  if (error) throw error;
  return product;
}

export async function updateProduct(id: string, data: Partial<Product>): Promise<Product> {
  const { data: product, error } = await supabaseAdmin
    .from("products")
    .update(data)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return product;
}

export async function deleteProduct(id: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from("products")
    .update({ is_active: false })
    .eq("id", id);
  if (error) throw error;
}

// ─── Profile ──────────────────────────────────────────────────────────────────

export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  if (error) return null;
  return data;
}

export async function upsertProfile(profile: Partial<Profile> & { id: string }): Promise<Profile> {
  const { data, error } = await supabase
    .from("profiles")
    .upsert(profile)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ─── Wishlist ─────────────────────────────────────────────────────────────────

export async function getWishlist(userId: string): Promise<WishlistItem[]> {
  const { data, error } = await supabase
    .from("wishlist")
    .select("*, product:products(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as WishlistItem[];
}

export async function addToWishlist(userId: string, productId: string): Promise<void> {
  const { error } = await supabase
    .from("wishlist")
    .upsert({ user_id: userId, product_id: productId });
  if (error) throw error;
}

export async function removeFromWishlist(userId: string, productId: string): Promise<void> {
  const { error } = await supabase
    .from("wishlist")
    .delete()
    .eq("user_id", userId)
    .eq("product_id", productId);
  if (error) throw error;
}

// ─── Cart ─────────────────────────────────────────────────────────────────────

export async function getCart(userId: string): Promise<CartItem[]> {
  const { data, error } = await supabase
    .from("cart")
    .select("*, product:products(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as CartItem[];
}

export async function addToCart(userId: string, productId: string, quantity = 1): Promise<void> {
  const { data: existing } = await supabase
    .from("cart")
    .select("id, quantity")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .single();

  if (existing) {
    const { error } = await supabase
      .from("cart")
      .update({ quantity: existing.quantity + quantity })
      .eq("id", existing.id);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from("cart")
      .insert({ user_id: userId, product_id: productId, quantity });
    if (error) throw error;
  }
}

export async function updateCartQty(cartItemId: string, quantity: number): Promise<void> {
  const { error } = await supabase
    .from("cart")
    .update({ quantity })
    .eq("id", cartItemId);
  if (error) throw error;
}

export async function removeFromCart(cartItemId: string): Promise<void> {
  const { error } = await supabase.from("cart").delete().eq("id", cartItemId);
  if (error) throw error;
}

export async function clearCart(userId: string): Promise<void> {
  const { error } = await supabase.from("cart").delete().eq("user_id", userId);
  if (error) throw error;
}

// ─── Orders ──────────────────────────────────────────────────────────────────

export async function createOrder(data: {
  user_id: string;
  total_amount: number;
  payment_id: string;
  payment_status: string;
  order_status: string;
  shipping_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_state: string;
  shipping_pincode: string;
}): Promise<string> {
  const { data: order, error } = await supabase
    .from("orders")
    .insert(data)
    .select("id")
    .single();
  if (error) throw error;
  return order.id;
}

export async function createOrderItems(
  orderId: string,
  items: { product_id: string; quantity: number; price: number }[]
): Promise<void> {
  const { error } = await supabase.from("order_items").insert(
    items.map((item) => ({ ...item, order_id: orderId }))
  );
  if (error) throw error;
}

export async function getUserOrders(userId: string): Promise<OrderWithItems[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*, product:products(*))")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as OrderWithItems[];
}

// ─── Admin ────────────────────────────────────────────────────────────────────

export async function getAllOrders(): Promise<OrderWithItems[]> {
  const { data, error } = await supabaseAdmin
    .from("orders")
    .select("*, order_items(*, product:products(*))")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as OrderWithItems[];
}

export async function updateOrderStatus(orderId: string, status: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from("orders")
    .update({ order_status: status })
    .eq("id", orderId);
  if (error) throw error;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  // Fetch all orders
  const { data: orders, error } = await supabaseAdmin
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;

  const allOrders = orders ?? [];
  const paidOrders = allOrders.filter((o) => o.payment_status === "paid");
  const total_revenue = paidOrders.reduce((sum, o) => sum + o.total_amount, 0);
  const total_orders = allOrders.length;
  const pending_orders = allOrders.filter((o) => o.order_status === "placed").length;
  const delivered_orders = allOrders.filter((o) => o.order_status === "delivered").length;

  // Monthly revenue (last 12 months)
  const monthlyMap: Record<string, number> = {};
  for (let i = 11; i >= 0; i--) {
    const d = subDays(new Date(), i * 30);
    const key = format(d, "MMM");
    monthlyMap[key] = 0;
  }
  paidOrders.forEach((o) => {
    const key = format(new Date(o.created_at), "MMM");
    if (key in monthlyMap) monthlyMap[key] += o.total_amount;
  });
  const monthly_revenue = Object.entries(monthlyMap).map(([month, revenue]) => ({
    month,
    revenue,
  }));

  // Orders by status
  const statusMap: Record<string, number> = {};
  allOrders.forEach((o) => {
    statusMap[o.order_status] = (statusMap[o.order_status] ?? 0) + 1;
  });
  const orders_by_status = Object.entries(statusMap).map(([status, count]) => ({
    status,
    count,
  }));

  // Daily orders (last 30 days)
  const dailyMap: Record<string, number> = {};
  for (let i = 29; i >= 0; i--) {
    const key = format(subDays(new Date(), i), "MM/dd");
    dailyMap[key] = 0;
  }
  allOrders.forEach((o) => {
    const key = format(new Date(o.created_at), "MM/dd");
    if (key in dailyMap) dailyMap[key] += 1;
  });
  const daily_orders = Object.entries(dailyMap).map(([date, count]) => ({ date, count }));

  return {
    total_revenue,
    total_orders,
    pending_orders,
    delivered_orders,
    monthly_revenue,
    orders_by_status,
    daily_orders,
  };
}
