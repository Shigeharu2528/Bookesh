export interface RestaurantMenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  deliveryTime: string;
  cuisine: string;
  imageUrl: string;
  isCinemaVendor: boolean;
  menu: RestaurantMenuItem[];
}

const restaurantsData: Restaurant[] = [
  {
    id: "1",
    name: "Cinema Snacks Hub",
    rating: 4.5,
    deliveryTime: "15-20 min",
    cuisine: "Snacks, Beverages",
    imageUrl: "/images/food/cinema-snacks-hub.jpg",
    isCinemaVendor: true,
    menu: [
      {
        id: "csh-popcorn",
        name: "Classic Butter Popcorn",
        price: 250,
        category: "Snacks",
        image: "/images/food/popcorn.jpg",
        description: "Large tub of freshly popped corn with molten butter.",
      },
      {
        id: "csh-nachos",
        name: "Nachos Supreme",
        price: 320,
        category: "Snacks",
        image: "/images/food/nachos.jpg",
        description: "Crispy nachos layered with cheese sauce and jalapeños.",
      },
      {
        id: "csh-hotdog",
        name: "Smoked Chicken Hot Dog",
        price: 210,
        category: "Snacks",
        image: "/images/food/hotdog.jpg",
        description: "Grilled chicken frankfurter with mustard and relish.",
      },
      {
        id: "csh-coke",
        name: "Coke Float",
        price: 150,
        category: "Beverages",
        image: "/images/food/coke-float.jpg",
        description: "Chilled cola topped with creamy vanilla ice cream.",
      },
    ],
  },
  {
    id: "2",
    name: "Pizza Paradise",
    rating: 4.3,
    deliveryTime: "25-30 min",
    cuisine: "Italian, Fast Food",
    imageUrl: "/images/food/pizza-paradise.jpg",
    isCinemaVendor: false,
    menu: [
      {
        id: "pp-margherita",
        name: "Wood-Fired Margherita",
        price: 420,
        category: "Pizza",
        image: "/images/food/margherita.jpg",
        description: "San Marzano tomato sauce, buffalo mozzarella, fresh basil.",
      },
      {
        id: "pp-pepperoni",
        name: "Double Pepperoni Feast",
        price: 480,
        category: "Pizza",
        image: "/images/food/pepperoni.jpg",
        description: "Loaded with premium pepperoni and aged cheddar blend.",
      },
      {
        id: "pp-truffle",
        name: "Truffle Mushroom Flatbread",
        price: 520,
        category: "Pizza",
        image: "/images/food/truffle-flatbread.jpg",
        description: "Caramelised onions, wild mushrooms, truffle oil drizzle.",
      },
      {
        id: "pp-tiramisu",
        name: "House Tiramisu Slice",
        price: 220,
        category: "Dessert",
        image: "/images/food/tiramisu.jpg",
        description: "Espresso-soaked ladyfingers and mascarpone cream.",
      },
    ],
  },
  {
    id: "3",
    name: "Burger Bros",
    rating: 4.6,
    deliveryTime: "20-25 min",
    cuisine: "American, Burgers",
    imageUrl: "/images/food/burger-bros.jpg",
    isCinemaVendor: true,
    menu: [
      {
        id: "bb-classic",
        name: "Classic Smash Burger",
        price: 330,
        category: "Burgers",
        image: "/images/food/classic-burger.jpg",
        description: "Double smash patties, cheddar, caramelised onions, secret sauce.",
      },
      {
        id: "bb-spicy",
        name: "Spicy Sriracha Chicken",
        price: 310,
        category: "Burgers",
        image: "/images/food/spicy-chicken-burger.jpg",
        description: "Crisp-fried chicken with spicy sriracha glaze and slaw.",
      },
      {
        id: "bb-vegan",
        name: "Plant-Powered Beyond Burger",
        price: 340,
        category: "Burgers",
        image: "/images/food/vegan-burger.jpg",
        description: "Chargrilled Beyond patty, vegan aioli, heirloom tomatoes.",
      },
      {
        id: "bb-loaded-fries",
        name: "Loaded BBQ Fries",
        price: 220,
        category: "Sides",
        image: "/images/food/loaded-fries.jpg",
        description: "Skin-on fries topped with smoky BBQ sauce and cheese.",
      },
    ],
  },
  {
    id: "4",
    name: "Wok & Roll",
    rating: 4.4,
    deliveryTime: "30-35 min",
    cuisine: "Chinese, Asian",
    imageUrl: "/images/food/wok-and-roll.jpg",
    isCinemaVendor: false,
    menu: [
      {
        id: "wr-noodles",
        name: "Dan Dan Chili Noodles",
        price: 360,
        category: "Noodles",
        image: "/images/food/noodles.jpg",
        description: "Hand-pulled noodles tossed in sesame-chili sauce and peanuts.",
      },
      {
        id: "wr-dim-sum",
        name: "Eight Treasure Dim Sum Basket",
        price: 410,
        category: "Dim Sum",
        image: "/images/food/dim-sum.jpg",
        description: "Assorted steamed dumplings with soy-ginger dip.",
      },
      {
        id: "wr-honey-chili",
        name: "Honey Chili Lotus Stem",
        price: 280,
        category: "Appetisers",
        image: "/images/food/lotus-stem.jpg",
        description: "Crispy lotus stems glazed with honey chili sauce.",
      },
      {
        id: "wr-boba",
        name: "Brown Sugar Boba Milk Tea",
        price: 190,
        category: "Beverages",
        image: "/images/food/boba.jpg",
        description: "Freshly brewed tea with caramelised brown sugar pearls.",
      },
    ],
  },
  {
    id: "5",
    name: "Sweet Treats",
    rating: 4.7,
    deliveryTime: "15-20 min",
    cuisine: "Desserts, Beverages",
    imageUrl: "/images/food/sweet-treats.jpg",
    isCinemaVendor: true,
    menu: [
      {
        id: "st-cheesecake",
        name: "New York Cheesecake Pot",
        price: 230,
        category: "Dessert",
        image: "/images/food/cheesecake.jpg",
        description: "Creamy cheesecake layered with berry compote and crumble.",
      },
      {
        id: "st-brownie",
        name: "Gooey Fudge Brownie",
        price: 190,
        category: "Dessert",
        image: "/images/food/brownie.jpg",
        description: "Dark chocolate brownie served warm with ganache.",
      },
      {
        id: "st-milkshake",
        name: "Salted Caramel Milkshake",
        price: 210,
        category: "Beverages",
        image: "/images/food/milkshake.jpg",
        description: "Creamy shake with caramel sauce and whipped topping.",
      },
      {
        id: "st-macarons",
        name: "Assorted Parisian Macarons",
        price: 250,
        category: "Dessert",
        image: "/images/food/macarons.jpg",
        description: "Box of six macarons in seasonal flavours.",
      },
    ],
  },
  {
    id: "6",
    name: "Spice Route",
    rating: 4.5,
    deliveryTime: "35-40 min",
    cuisine: "Indian, North Indian",
    imageUrl: "/images/food/spice-route.jpg",
    isCinemaVendor: false,
    menu: [
      {
        id: "sr-butter-chicken",
        name: "Delhi Butter Chicken",
        price: 380,
        category: "Mains",
        image: "/images/food/butter-chicken.jpg",
        description: "Creamy tomato gravy with char-grilled chicken tikka.",
      },
      {
        id: "sr-paneer",
        name: "Tandoori Paneer Tikka",
        price: 320,
        category: "Starters",
        image: "/images/food/paneer-tikka.jpg",
        description: "Cottage cheese cubes marinated in hung curd and spices.",
      },
      {
        id: "sr-biryani",
        name: "Lucknowi Dum Biryani",
        price: 360,
        category: "Mains",
        image: "/images/food/biryani.jpg",
        description: "Fragrant basmati rice layered with saffron and spices.",
      },
      {
        id: "sr-lassi",
        name: "Kesar Pista Lassi",
        price: 140,
        category: "Beverages",
        image: "/images/food/lassi.jpg",
        description: "Sweet yoghurt drink infused with saffron and pistachio.",
      },
    ],
  },
];

export const restaurants = restaurantsData;

export const getRestaurantById = (id: string) =>
  restaurantsData.find((restaurant) => restaurant.id === id);
