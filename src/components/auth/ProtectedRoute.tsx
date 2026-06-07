import { useAuth } from "@/hooks/useAuth";
import { useAuthModal } from "@/context/AuthModalContext";

interface ProtectedRouteProps {
  component: React.ComponentType;
}

/**
 * Supabase-based ProtectedRoute.
 * If the user is not authenticated, opens the AuthModal instead of redirecting.
 * After successful auth, renders the protected component.
 */
export function ProtectedRoute({ component: Component }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();
  const { isOpen, openAuthModal } = useAuthModal();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    if (!isOpen) {
      // Trigger modal on next tick so the component can mount first
      setTimeout(() => openAuthModal(), 0);
    }
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-muted-foreground text-sm uppercase tracking-widest">
          Sign in to access this page
        </p>
      </div>
    );
  }

  return <Component />;
}
