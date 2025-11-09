import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { Cart } from "@/components/Cart";
import { fetchHealth } from "@/integrations/javaBackend";

const BackendStatus = () => {
  const { items, removeItem, isCartOpen, setIsCartOpen } = useCart();
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["java-backend-health"],
    queryFn: fetchHealth,
  });

  const formattedPayload = useMemo(() => {
    if (!data) return "";
    return JSON.stringify(data, null, 2);
  }, [data]);

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemsCount={items.length} onCartClick={() => setIsCartOpen(true)} />
      <main className="container max-w-4xl py-10 space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Java Backend Status</h1>
          <p className="text-muted-foreground">
            Monitor the health endpoint exposed by the Spring-less Java service that feeds featured
            events to Bookesh.
          </p>
        </div>

        <Card className="p-6 space-y-4 bg-gradient-card border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-wide text-muted-foreground">Endpoint</p>
              <p className="font-semibold text-foreground">/api/health</p>
            </div>
            <Button variant="outline" onClick={() => refetch()} disabled={isLoading}>
              {isLoading ? "Refreshing…" : "Refresh"}
            </Button>
          </div>

          {isError ? (
            <p className="text-destructive">
              Unable to reach the Java backend. Ensure the service is running and accessible.
            </p>
          ) : (
            <pre className="bg-black/80 text-white text-sm rounded-lg p-4 overflow-auto">
              {formattedPayload || "Awaiting response…"}
            </pre>
          )}
        </Card>
      </main>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        onRemoveItem={removeItem}
      />
    </div>
  );
};

export default BackendStatus;
