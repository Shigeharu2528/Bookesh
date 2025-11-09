import { useCallback, useEffect, useRef, useState } from "react";

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";
const DEFAULT_THEME_COLOR = "#f97316";

export interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

export interface RazorpayErrorResponse {
  error: {
    code: string;
    description: string;
    source: string;
    step: string;
    reason: string;
    metadata: {
      order_id?: string;
      payment_id?: string;
    };
  };
}

interface RazorpayPrefill {
  name?: string;
  email?: string;
  contact?: string;
}

interface RazorpayMethodOptions {
  upi?: boolean;
  card?: boolean;
  netbanking?: boolean;
  wallet?: boolean;
}

interface RazorpayThemeOptions {
  color?: string;
}

interface RazorpayModalOptions {
  ondismiss?: () => void;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency?: string;
  name?: string;
  description?: string;
  image?: string;
  order_id?: string;
  prefill?: RazorpayPrefill;
  notes?: Record<string, string>;
  handler: (response: RazorpaySuccessResponse) => void;
  method?: RazorpayMethodOptions;
  modal?: RazorpayModalOptions;
  theme?: RazorpayThemeOptions;
  retry?: {
    enabled: boolean;
    max_count: number;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: "payment.failed", handler: (response: RazorpayErrorResponse) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface OpenCheckoutOptions {
  amount: number;
  currency?: string;
  name: string;
  description?: string;
  image?: string;
  orderId?: string;
  prefill?: RazorpayPrefill;
  notes?: Record<string, string>;
  themeColor?: string;
  method?: RazorpayMethodOptions;
  onSuccess: (response: RazorpaySuccessResponse) => void;
  onFailure?: (response: RazorpayErrorResponse) => void;
  onModalDismiss?: () => void;
}

export const useRazorpayCheckout = () => {
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<Error | null>(null);
  const listenersRef = useRef<{ load?: () => void; error?: () => void }>({});

  useEffect(() => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${RAZORPAY_SCRIPT_URL}"]`
    );

    const handleLoad = () => {
      setIsReady(true);
      setIsLoading(false);
      setLoadError(null);
    };

    const handleError = () => {
      setIsReady(false);
      setIsLoading(false);
      setLoadError(new Error("Failed to load Razorpay SDK"));
    };

    if (window.Razorpay) {
      handleLoad();
      return;
    }

    if (existingScript) {
      listenersRef.current.load = handleLoad;
      listenersRef.current.error = handleError;
      existingScript.addEventListener("load", handleLoad);
      existingScript.addEventListener("error", handleError);
      return () => {
        if (listenersRef.current.load) {
          existingScript.removeEventListener("load", listenersRef.current.load);
        }
        if (listenersRef.current.error) {
          existingScript.removeEventListener("error", listenersRef.current.error);
        }
      };
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = handleLoad;
    script.onerror = handleError;
    document.body.appendChild(script);

    return () => {
      script.onload = null;
      script.onerror = null;
    };
  }, []);

  const openCheckout = useCallback(
    ({
      amount,
      currency = "INR",
      name,
      description,
      image,
      orderId,
      prefill,
      notes,
      themeColor,
      method,
      onSuccess,
      onFailure,
      onModalDismiss,
    }: OpenCheckoutOptions) => {
      if (!window.Razorpay) {
        throw new Error("Razorpay SDK not loaded");
      }

      const configuredKey = import.meta.env.VITE_RAZORPAY_KEY_ID;

      if (!configuredKey) {
        if (import.meta.env.DEV) {
          // Provide a helpful warning during local development.
          // eslint-disable-next-line no-console
          console.warn(
            "VITE_RAZORPAY_KEY_ID is not set. Using Razorpay's public test key for local development."
          );
        } else {
          throw new Error("VITE_RAZORPAY_KEY_ID is not configured for this environment.");
        }
      }

      const keyId = configuredKey ?? "rzp_test_1DP5mmOlF5G5ag";

      const razorpay = new window.Razorpay({
        key: keyId,
        amount: Math.round(amount * 100),
        currency,
        name,
        description,
        image,
        order_id: orderId,
        prefill,
        notes,
        handler: onSuccess,
        method: {
          upi: true,
          card: true,
          netbanking: false,
          wallet: false,
          ...method,
        },
        modal: {
          ondismiss: onModalDismiss,
        },
        theme: {
          color: themeColor ?? DEFAULT_THEME_COLOR,
        },
        retry: {
          enabled: true,
          max_count: 1,
        },
      });

      if (onFailure) {
        razorpay.on("payment.failed", onFailure);
      }

      razorpay.open();
    },
    []
  );

  return {
    isReady,
    isLoading,
    loadError,
    openCheckout,
  };
};
