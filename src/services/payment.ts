import { openRazorpay } from "./razorpay";

export interface PaymentOptions {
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
 * Modular payment gateway entry point.
 * Checks environment variables to decide whether to use a mock payment gateway
 * for development, or the actual Razorpay integration for production.
 */
export function processPayment(options: PaymentOptions): void {
  const useMock = import.meta.env.VITE_USE_MOCK_PAYMENT === "true";

  if (useMock) {
    console.info("💳 [Mock Payment Gateway] Initiating transaction for", options.amount / 100, "INR");
    
    // Simulate network delay and user interaction
    setTimeout(() => {
      // Automatically succeed in mock mode
      const mockPaymentId = `pay_mock_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      console.info("✅ [Mock Payment Gateway] Payment successful. ID:", mockPaymentId);
      options.onSuccess(mockPaymentId);
      
      // If you wanted to simulate failures, you could do:
      // if (Math.random() > 0.8) options.onFailure();
    }, 1500);
    
    return;
  }

  // Use the actual Razorpay integration
  openRazorpay(options);
}
