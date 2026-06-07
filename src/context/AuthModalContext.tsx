import React, { createContext, useContext, useState, useCallback } from "react";

interface AuthModalContextValue {
  isOpen: boolean;
  onSuccessCallback: (() => void) | null;
  openAuthModal: (onSuccess?: () => void) => void;
  closeAuthModal: () => void;
  triggerSuccess: () => void;
}

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [onSuccessCallback, setOnSuccessCallback] = useState<(() => void) | null>(null);

  const openAuthModal = useCallback((onSuccess?: () => void) => {
    setOnSuccessCallback(() => onSuccess ?? null);
    setIsOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsOpen(false);
    setOnSuccessCallback(null);
  }, []);

  const triggerSuccess = useCallback(() => {
    if (onSuccessCallback) onSuccessCallback();
    closeAuthModal();
  }, [onSuccessCallback, closeAuthModal]);

  return (
    <AuthModalContext.Provider
      value={{ isOpen, onSuccessCallback, openAuthModal, closeAuthModal, triggerSuccess }}
    >
      {children}
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) throw new Error("useAuthModal must be used within AuthModalProvider");
  return ctx;
}
