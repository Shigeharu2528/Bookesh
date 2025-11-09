import { Header } from "@/components/Header";
import { FoodCard } from "@/components/FoodCard";
import { Cart } from "@/components/Cart";
import { useCart } from "@/contexts/CartContext";
import { restaurants } from "@/data/restaurantsData";

const Food = () => {
  const { items, removeItem, isCartOpen, setIsCartOpen } = useCart();

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemsCount={items.length} onCartClick={() => setIsCartOpen(true)} />
      
      <div className="container py-6">
        <main>
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Food For You</h1>
                <p className="text-muted-foreground">Order food for home or cinema delivery</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {restaurants.map((restaurant) => (
                  <FoodCard key={restaurant.id} {...restaurant} />
                ))}
              </div>
            </div>
        </main>
      </div>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        onRemoveItem={removeItem}
      />
    </div>
  );
};

export default Food;
