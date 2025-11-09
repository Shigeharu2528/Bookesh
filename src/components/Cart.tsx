import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Trash2, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useRazorpayCheckout } from "@/hooks/useRazorpayCheckout";
import type { RazorpayErrorResponse } from "@/hooks/useRazorpayCheckout";

interface CartItem {
  id: string;
  type: "movie" | "event" | "food";
  title: string;
  details: string;
  price: number;
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
}

export const Cart = ({ isOpen, onClose, items, onRemoveItem }: CartProps) => {
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const { isReady, isLoading, loadError, openCheckout } = useRazorpayCheckout();
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const taxes = Math.round(subtotal * 0.18);
    const grandTotal = subtotal + taxes;
    return { subtotal, taxes, grandTotal };
  }, [items]);

  useEffect(() => {
    if (loadError) {
      toast({
        title: "Payment unavailable",
        description: "We couldn't load the Razorpay checkout. Please refresh the page and try again.",
        variant: "destructive",
      });
    }
  }, [loadError, toast]);

  const handleCheckout = () => {
    if (items.length === 0 || isProcessingPayment) {
      return;
    }

    if (!isReady) {
      toast({
        title: "Payment initializing",
        description: "Payment gateway is still loading. Please try again in a moment.",
      });
      return;
    }

    const customerName =
      (user?.user_metadata?.full_name as string | undefined) ?? undefined;
    const customerContact =
      user?.phone ?? (user?.user_metadata?.phone as string | undefined) ?? undefined;

    const payloadItems = items.map((item) => ({
      id: item.id,
      type: item.type,
      title: item.title,
      details: item.details,
      price: item.price,
      quantity: item.quantity,
    }));

    setIsProcessingPayment(true);

    try {
      openCheckout({
        name: "Bookesh",
        description: "Complete your booking securely with Razorpay",
        amount: totals.grandTotal,
        prefill: {
          name: customerName,
          email: user?.email ?? undefined,
          contact: customerContact,
        },
        notes: {
          booking_summary: JSON.stringify(payloadItems),
        },
        onSuccess: (response) => {
          setIsProcessingPayment(false);

          const confirmationData = {
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id,
            signature: response.razorpay_signature,
            amountPaid: totals.grandTotal,
            timestamp: new Date().toISOString(),
            bookingReference: `BOOK-${Date.now().toString().slice(-6)}`,
            items: payloadItems,
            customerEmail: user?.email ?? null,
            customerName: customerName ?? null,
          };

          clearCart();
          onClose();
          navigate("/booking/confirmed", { state: confirmationData });
        },
        onFailure: (response: RazorpayErrorResponse) => {
          setIsProcessingPayment(false);
          toast({
            title: "Payment failed",
            description: response.error.description ?? "Unable to complete the payment. Please try again.",
            variant: "destructive",
          });
        },
        onModalDismiss: () => {
          setIsProcessingPayment(false);
        },
      });
    } catch (error) {
      setIsProcessingPayment(false);
      toast({
        title: "Payment unavailable",
        description: error instanceof Error ? error.message : "Unable to open the payment gateway.",
        variant: "destructive",
      });
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-card border-l border-border z-50 animate-in slide-in-from-right">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Your Cart</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <ScrollArea className="flex-1 p-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full space-y-2 text-center">
                <ShoppingCart className="h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground">Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex space-x-3 p-3 rounded-lg bg-gradient-card">
                    <div className="flex-1 space-y-1">
                      <h3 className="font-medium text-sm text-foreground">{item.title}</h3>
                      <p className="text-xs text-muted-foreground">{item.details}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-primary">
                          ₹{item.price * item.quantity}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Qty: {item.quantity}
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onRemoveItem(item.id)}
                      className="h-8 w-8"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>

          {items.length > 0 && (
            <div className="p-4 border-t border-border space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">₹{totals.subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxes & Fees</span>
                  <span className="text-foreground">₹{totals.taxes}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-base font-semibold">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary">₹{totals.grandTotal}</span>
                </div>
              </div>
              <Button
                variant="hero"
                size="lg"
                className="w-full"
                onClick={handleCheckout}
                disabled={!isReady || isLoading || isProcessingPayment}
              >
                {isProcessingPayment ? "Processing..." : "Pay with Razorpay"}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                UPI and card payments are supported through Razorpay.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
