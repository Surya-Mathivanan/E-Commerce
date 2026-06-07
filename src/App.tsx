import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { AuthModalProvider } from "@/context/AuthModalContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AdminProtectedRoute } from "@/components/auth/AdminProtectedRoute";

import { UserLayout } from "@/components/layout/UserLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";

import Home from "@/pages/Home";
import ProductDetail from "@/pages/ProductDetail";
import Wishlist from "@/pages/Wishlist";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import Orders from "@/pages/Orders";
import Account from "@/pages/Account";
import Collections from "@/pages/Collections";
import Bespoke from "@/pages/Bespoke";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Legal from "@/pages/Legal";

import AdminLogin from "@/pages/admin/AdminLogin";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminProducts from "@/pages/admin/AdminProducts";
import AdminProductForm from "@/pages/admin/AdminProductForm";
import AdminOrders from "@/pages/admin/AdminOrders";

import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

function AdminRoutes() {
  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin" component={AdminLogin} />
        <Route path="/admin/dashboard">
          <AdminProtectedRoute component={AdminDashboard} />
        </Route>
        <Route path="/admin/products/add">
          <AdminProtectedRoute component={AdminProductForm} />
        </Route>
        <Route path="/admin/products/:id/edit">
          <AdminProtectedRoute component={AdminProductForm} />
        </Route>
        <Route path="/admin/products">
          <AdminProtectedRoute component={AdminProducts} />
        </Route>
        <Route path="/admin/orders">
          <AdminProtectedRoute component={AdminOrders} />
        </Route>
        <Route component={NotFound} />
      </Switch>
    </AdminLayout>
  );
}

function UserRoutes() {
  return (
    <UserLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/collections" component={Collections} />
        <Route path="/bespoke" component={Bespoke} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route path="/legal" component={Legal} />
        <Route path="/product/:id" component={ProductDetail} />
        <Route path="/wishlist">
          <ProtectedRoute component={Wishlist} />
        </Route>
        <Route path="/cart">
          <ProtectedRoute component={Cart} />
        </Route>
        <Route path="/checkout">
          <ProtectedRoute component={Checkout} />
        </Route>
        <Route path="/orders">
          <ProtectedRoute component={Orders} />
        </Route>
        <Route path="/account">
          <ProtectedRoute component={Account} />
        </Route>
        <Route component={NotFound} />
      </Switch>
    </UserLayout>
  );
}

function Router() {
  const [location] = useLocation();
  if (location.startsWith("/admin")) return <AdminRoutes />;
  return <UserRoutes />;
}

function App() {
  return (
    <WouterRouter>
      <QueryClientProvider client={queryClient}>
        <AuthModalProvider>
          <TooltipProvider>
            <Router />
            <Toaster />
          </TooltipProvider>
        </AuthModalProvider>
      </QueryClientProvider>
    </WouterRouter>
  );
}

export default App;
