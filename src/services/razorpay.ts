// Razorpay type declaration for global window object
declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id?: string;
  prefill: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme?: { color?: string };
  handler?: (response: { razorpay_payment_id: string }) => void;
  modal?: { ondismiss?: () => void };
}

interface RazorpayInstance {
  open: () => void;
}

export interface RazorpayPaymentOptions {
  /** Amount in paise (INR) — multiply rupees by 100 */
  amount: number;
  orderId?: string;
  name?: string;
  email?: string;
  phone?: string;
  onSuccess: (paymentId: string) => void;
  onFailure: () => void;
}

/**
 * Opens the Razorpay checkout modal.
 * NOTE: For production, create a Razorpay order server-side and pass the orderId.
 * For MVP, we use client-side only (no server-side order ID required in test mode).
 */
export function openRazorpay(options: RazorpayPaymentOptions): void {
  const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID as string;

  if (!keyId) {
    console.error("Razorpay key not configured. Set VITE_RAZORPAY_KEY_ID in .env");
    options.onFailure();
    return;
  }

  if (!window.Razorpay) {
    console.error("Razorpay script not loaded. Ensure the script tag is in index.html");
    options.onFailure();
    return;
  }

  const rzp = new window.Razorpay({
    key: keyId,
    amount: options.amount,
    currency: "INR",
    name: "HouseOfPrime.Jewels",
    description: "Luxury Jewelry Order",
    order_id: options.orderId,
    prefill: {
      name: options.name,
      email: options.email,
      contact: options.phone,
    },
    theme: { color: "#D4AF37" },
    handler: (response) => options.onSuccess(response.razorpay_payment_id),
    modal: { ondismiss: options.onFailure },
  });

  rzp.open();
}
