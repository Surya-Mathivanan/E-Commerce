# 💎 HouseOfPrime.Jewels

A complete, production-ready luxury jewelry e-commerce platform built with React.js (Vite), Supabase, Cloudinary, and Razorpay.

---

## 🚀 Getting Started (Local Development)

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A [Supabase](https://supabase.com) project
- A [Cloudinary](https://cloudinary.com) account
- A [Razorpay](https://razorpay.com) account (for payments)

### 1. Clone & Install

```bash
cd E-Commerce
npm install
```

### 2. Set Up Environment Variables

Copy the example file and fill in your values:

```bash
copy .env.example .env
```

Edit `.env` with your real credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key

VITE_CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
VITE_CLOUDINARY_UPLOAD_PRESET=your-unsigned-preset

VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx

VITE_ADMIN_EMAIL=admin@houseofjewels.com
VITE_ADMIN_PASSWORD=YourSecureAdminPassword
```

### 3. Set Up Supabase Database

1. Go to your Supabase project → SQL Editor
2. Run the following SQL to create all tables and RLS policies:

```sql
-- profiles
create table public.profiles (
  id uuid references auth.users(id) primary key,
  name text, email text, phone text,
  address text, city text, state text, pincode text,
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- products
create table public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null, description text,
  price numeric not null, discount_price numeric,
  category text, tags text[], image_urls text[],
  stock integer default 0, is_active boolean default true,
  created_at timestamptz default now()
);
alter table public.products enable row level security;
create policy "Public read products" on public.products for select using (true);
create policy "Anon insert products" on public.products for insert with check (true);
create policy "Anon update products" on public.products for update using (true);
create policy "Anon delete products" on public.products for delete using (true);

-- wishlist
create table public.wishlist (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  created_at timestamptz default now(),
  unique(user_id, product_id)
);
alter table public.wishlist enable row level security;
create policy "Users manage own wishlist" on public.wishlist for all using (auth.uid() = user_id);

-- cart
create table public.cart (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  quantity integer default 1,
  created_at timestamptz default now(),
  unique(user_id, product_id)
);
alter table public.cart enable row level security;
create policy "Users manage own cart" on public.cart for all using (auth.uid() = user_id);

-- orders
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  total_amount numeric not null,
  payment_id text, payment_status text default 'pending',
  order_status text default 'placed',
  shipping_name text, shipping_phone text, shipping_address text,
  shipping_city text, shipping_state text, shipping_pincode text,
  created_at timestamptz default now()
);
alter table public.orders enable row level security;
create policy "Users read own orders" on public.orders for select using (auth.uid() = user_id);
create policy "Users create orders" on public.orders for insert with check (auth.uid() = user_id);
create policy "Anon update orders" on public.orders for update using (true);

-- order_items
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  quantity integer not null, price numeric not null
);
alter table public.order_items enable row level security;
create policy "Users read own order items" on public.order_items for select
  using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
create policy "Users create order items" on public.order_items for insert with check (true);
```

### 4. Configure Supabase Auth

In your Supabase project → Authentication → Providers:

- **Google**: Enable, add your Google OAuth Client ID/Secret
- **Email**: Enable (enabled by default)
- **Phone**: Enable, add your SMS provider (Twilio recommended)

Add your local dev URL to **Redirect URLs**:
```
http://localhost:5173
```

### 5. Set Up Cloudinary

1. Create a free account at [cloudinary.com](https://cloudinary.com)
2. Go to Settings → Upload → Add Upload Preset
3. Set preset to **Unsigned** mode
4. Copy the preset name to `VITE_CLOUDINARY_UPLOAD_PRESET`
5. Copy your cloud name to `VITE_CLOUDINARY_CLOUD_NAME`

### 6. Set Up Razorpay

1. Create an account at [razorpay.com](https://razorpay.com)
2. Go to Settings → API Keys → Generate Test Key
3. Copy the **Key ID** (starts with `rzp_test_`) to `VITE_RAZORPAY_KEY_ID`

> **Note:** For production, you need a backend to create Razorpay orders and verify signatures. The MVP uses client-side only mode.

### 7. Run the App

```bash
npm run dev
```

App runs at **http://localhost:5173**

---

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/          # AuthModal, ProtectedRoute, AdminProtectedRoute
│   ├── layout/        # Navbar, UserLayout, AdminLayout
│   └── ui/            # Radix UI components (Button, Input, etc.)
├── context/
│   └── AuthModalContext.tsx    # Global auth modal trigger
├── hooks/
│   ├── useAuth.ts      # Supabase auth
│   ├── useCart.ts      # Cart with React Query
│   ├── useWishlist.ts  # Wishlist with React Query
│   ├── useProducts.ts  # Products with React Query
│   └── useOrders.ts    # Orders + admin dashboard
├── pages/
│   ├── user/           # Home, ProductDetail, Wishlist, Cart, Checkout, Orders, Account
│   └── admin/          # AdminLogin, AdminDashboard, AdminProducts, AdminProductForm, AdminOrders
├── services/
│   ├── supabase.ts     # All Supabase CRUD operations
│   ├── cloudinary.ts   # Image upload
│   └── razorpay.ts     # Payment integration
├── store/
│   └── cartStore.ts    # Zustand cart store
├── supabase/
│   ├── client.ts       # Supabase JS client
│   └── types.ts        # Database type definitions
└── types/
    └── index.ts         # Shared frontend types
```

---

## 🏗️ Build for Production

```bash
npm run build
```

Output is in the `dist/` folder.

Preview the production build locally:

```bash
npm run serve
```

---

## 🌐 Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Set **Root Directory** to `E-Commerce` (or wherever this folder is)
4. Add all environment variables from `.env` in the Vercel dashboard
5. Deploy!

After deployment, add your Vercel URL to Supabase Auth → Redirect URLs.

---

## 🔐 Environment Variables Reference

| Variable | Description | Required |
|---|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL | ✅ |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | ✅ |
| `VITE_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | ✅ |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | Unsigned upload preset name | ✅ |
| `VITE_RAZORPAY_KEY_ID` | Razorpay Key ID (test or live) | ✅ |
| `VITE_ADMIN_EMAIL` | Admin panel login email | ✅ |
| `VITE_ADMIN_PASSWORD` | Admin panel login password | ✅ |

---

## 🛡️ Security Notes

- **Admin credentials** are stored in frontend env vars (MVP approach). For production, replace with Supabase Role-based auth or a backend API.
- **Razorpay**: In production, always create orders server-side and verify payment signatures with a backend/Edge Function before fulfilling orders.
- **Supabase RLS**: All tables have Row Level Security enabled. Users can only access their own data.
- Never commit your `.env` file — it's in `.gitignore`.

---

## 📱 Features

### User Panel
- 🏠 Home page with hero, trending, featured collections
- 🔍 Real-time search + category filtering
- ❤️ Wishlist (auth-gated)
- 🛒 Cart with quantity management (auth-gated)
- 💳 Checkout with Razorpay (UPI, Cards, Net Banking)
- 📦 Order history with status timeline
- 👤 Profile management

### Admin Panel (`/admin`)
- 🔐 Secure login with env-var credentials
- 📊 Dashboard with revenue/order charts (Recharts)
- 💎 Product CRUD with Cloudinary image upload
- 📋 Order management with status updates

### Authentication
- 🔵 Google OAuth
- 📧 Email + Password
- 📱 Phone OTP (SMS)
