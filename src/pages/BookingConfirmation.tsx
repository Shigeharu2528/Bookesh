import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, Mail, ReceiptIndianRupee } from "lucide-react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

type CartItemSummary = {
  id: string;
  type: "movie" | "event" | "food";
  title: string;
  details: string;
  price: number;
  quantity: number;
};

interface BookingConfirmationState {
  paymentId: string;
  orderId?: string;
  signature?: string;
  amountPaid: number;
  timestamp: string;
  bookingReference: string;
  items: CartItemSummary[];
  customerEmail: string | null;
  customerName: string | null;
}

const BookingConfirmation = () => {
  const { state } = useLocation() as { state: BookingConfirmationState | null };

  if (!state) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container max-w-2xl py-16">
          <Card className="p-8 border-dashed border-2 border-primary/40 text-center space-y-4">
            <h1 className="text-2xl font-bold text-foreground">No booking details found</h1>
            <p className="text-muted-foreground">
              Please complete a booking to view the confirmation page.
            </p>
            <div className="flex gap-3 justify-center">
              <Link to="/">
                <Button variant="hero">Browse Experiences</Button>
              </Link>
              <Link to="/movies">
                <Button variant="outline">Book a Movie</Button>
              </Link>
            </div>
          </Card>
        </main>
      </div>
    );
  }

  const { items, amountPaid, paymentId, orderId, signature, timestamp, bookingReference } = state;
  const customerEmail = state.customerEmail ?? undefined;
  const customerName = state.customerName ?? undefined;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxes = Math.max(amountPaid - subtotal, 0);
  const formattedTimestamp = new Date(timestamp).toLocaleString();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container max-w-3xl py-12">
        <Card className="p-8 md:p-10 space-y-8 border-border bg-gradient-card">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-12 w-12 text-green-500 shrink-0" />
              <div className="space-y-1">
                <h1 className="text-3xl font-bold text-foreground">Booking Confirmed!</h1>
                <p className="text-muted-foreground">
                  Thank you{customerName ? `, ${customerName}` : ""}! Your payment was successful.
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Booking Ref</p>
              <p className="text-lg font-bold text-foreground">{bookingReference}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-background/80 p-4 space-y-2">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Payment ID</p>
              <p className="font-semibold text-foreground break-all">{paymentId}</p>
              {orderId && (
                <>
                  <Separator />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Razorpay Order</p>
                    <p className="text-sm font-medium text-foreground break-all">{orderId}</p>
                  </div>
                </>
              )}
              {signature && (
                <>
                  <Separator />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Signature</p>
                    <p className="text-xs text-muted-foreground break-all">{signature}</p>
                  </div>
                </>
              )}
            </div>

            <div className="rounded-lg border border-border bg-background/80 p-4 space-y-2">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Payment Summary</p>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Taxes & Fees</span>
                <span className="text-foreground">₹{taxes}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span className="text-foreground">Amount Paid</span>
                <span className="text-primary">₹{amountPaid}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <ReceiptIndianRupee className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Booking Details</h2>
            </div>
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-border bg-background/80 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="uppercase">
                        {item.type}
                      </Badge>
                      <p className="font-semibold text-foreground">{item.title}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      <p className="text-lg font-semibold text-primary">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.details}</p>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Payment Time</p>
              <p className="text-sm font-medium text-foreground">{formattedTimestamp}</p>
            </div>
            {customerEmail && (
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Receipt sent to</p>
                  <p className="text-sm font-medium text-foreground">{customerEmail}</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-between gap-3 pt-4">
            <Link to="/">
              <Button variant="outline">Go to Homepage</Button>
            </Link>
            <div className="flex gap-3">
              <Link to="/movies">
                <Button variant="ghost">Book Another Movie</Button>
              </Link>
              <Link to="/events">
                <Button variant="hero">Explore Events</Button>
              </Link>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default BookingConfirmation;
