export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  spiceLevel?: "mild" | "medium" | "hot";
  dietary?: string[];
  addOns?: string[];
  image?: string;
  comingSoon?: boolean;
}

export const menuItems: MenuItem[] = [
  // CHAI AND TEA
  {
    id: "doodh-patti",
    name: "Doodh Patti Chai",
    description: "Strong brewed tea cooked with milk for a rich, classic taste.",
    category: "Chai and Tea",
    price: 8,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&q=80",
    addOns: ["Extra doodh", "Extra patti strong", "Ginger", "Honey"],
  },
  {
    id: "kashmiri-chai",
    name: "Kashmiri Pink Chai",
    description: "Smooth and creamy with a light sweet finish. Best with biscuits.",
    category: "Chai and Tea",
    price: 12,
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80",
    addOns: ["Extra doodh", "Honey"],
  },
  {
    id: "masala-chai",
    name: "Masala Chai",
    description: "Warm spices blended into chai for extra comfort.",
    category: "Chai and Tea",
    price: 10,
    spiceLevel: "medium",
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=80",
    addOns: ["Extra doodh", "Extra patti strong", "Ginger"],
  },
  {
    id: "elaichi-chai",
    name: "Elaichi Chai",
    description: "Cardamom aroma for a clean, refreshing sip.",
    category: "Chai and Tea",
    price: 10,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
    addOns: ["Extra doodh", "Honey"],
  },
  {
    id: "green-tea",
    name: "Green Tea",
    description: "Light and soothing, perfect after a meal.",
    category: "Chai and Tea",
    price: 8,
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80",
    addOns: ["Honey", "Ginger"],
  },
  {
    id: "lemon-tea",
    name: "Lemon Tea",
    description: "Zesty, refreshing, and easy on the stomach.",
    category: "Chai and Tea",
    price: 8,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
    addOns: ["Honey", "Ginger"],
  },

  // PARATHAS
  {
    id: "plain-paratha",
    name: "Classic Plain Paratha",
    description: "Flaky, golden, hot off the tawa. Simple and satisfying.",
    category: "Parathas",
    price: 6,
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&q=80",
    addOns: ["With achar", "With raita", "With chutney", "With butter", "With yogurt"],
  },
  {
    id: "anda-paratha",
    name: "Anda Paratha",
    description: "Paratha layered with egg for a filling breakfast or late night bite.",
    category: "Parathas",
    price: 12,
    dietary: ["Contains eggs"],
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80",
    addOns: ["With achar", "With raita", "With chutney", "With butter"],
  },
  {
    id: "aloo-paratha",
    name: "Aloo Paratha",
    description: "Soft potato filling with desi spices, served hot and hearty.",
    category: "Parathas",
    price: 10,
    spiceLevel: "mild",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&q=80",
    addOns: ["With achar", "With raita", "With chutney", "With butter", "With yogurt"],
  },
  {
    id: "chicken-paratha",
    name: "Chicken Paratha Roll",
    description: "Juicy chicken filling wrapped in warm paratha for an easy takeaway meal.",
    category: "Parathas",
    price: 18,
    spiceLevel: "medium",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80",
    addOns: ["With chutney", "With raita", "Extra butter"],
  },
  {
    id: "cheese-paratha",
    name: "Cheese Paratha",
    description: "Melted cheese inside a crisp paratha, perfect with chai.",
    category: "Parathas",
    price: 14,
    dietary: ["Contains dairy"],
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    addOns: ["With achar", "With chutney", "With butter"],
  },
  {
    id: "mix-paratha",
    name: "Mix Paratha",
    description: "A balanced filling with spices for a full flavor bite.",
    category: "Parathas",
    price: 14,
    spiceLevel: "medium",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80",
    addOns: ["With achar", "With raita", "With chutney", "With butter", "With yogurt"],
  },

  // TEA TIME SNACKS
  {
    id: "biscuits",
    name: "Biscuits Selection",
    description: "Classic tea biscuits that pair perfectly with hot chai.",
    category: "Tea Time Snacks",
    price: 5,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80",
  },
  {
    id: "rusks",
    name: "Rusks",
    description: "Crisp, toasted rusks for the ultimate dip and crunch.",
    category: "Tea Time Snacks",
    price: 6,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
  },
  {
    id: "samosa",
    name: "Samosa",
    description: "Golden crispy shell with spicy filling. Best with chutney.",
    category: "Tea Time Snacks",
    price: 8,
    spiceLevel: "medium",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80",
    addOns: ["With chutney", "With ketchup"],
  },
  {
    id: "pakora",
    name: "Pakora",
    description: "Crunchy desi fritters, fresh and hot.",
    category: "Tea Time Snacks",
    price: 10,
    spiceLevel: "medium",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800&q=80",
    addOns: ["With chutney", "With ketchup"],
  },
  {
    id: "fries",
    name: "Fries",
    description: "Crispy salted fries for a quick snack.",
    category: "Tea Time Snacks",
    price: 12,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80",
    addOns: ["Ketchup", "Mayo"],
  },
  {
    id: "nuggets",
    name: "Nuggets",
    description: "Crunchy nuggets, easy and shareable.",
    category: "Tea Time Snacks",
    price: 15,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&q=80",
    addOns: ["Ketchup", "Mayo"],
  },

  // LIGHT BITES AND SIDES
  {
    id: "raita",
    name: "Raita",
    description: "Cool, creamy, and refreshing.",
    category: "Light Bites and Sides",
    price: 5,
    dietary: ["Contains dairy"],
    image: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&q=80",
  },
  {
    id: "mint-chutney",
    name: "Mint Chutney",
    description: "Fresh mint kick, perfect with paratha and snacks.",
    category: "Light Bites and Sides",
    price: 3,
    image: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&q=80",
  },
  {
    id: "achar",
    name: "Achar",
    description: "Tangy desi pickle for extra punch.",
    category: "Light Bites and Sides",
    price: 3,
    spiceLevel: "hot",
    image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=800&q=80",
  },
  {
    id: "ketchup-mayo",
    name: "Ketchup and Mayo",
    description: "Simple dips for fries and nuggets.",
    category: "Light Bites and Sides",
    price: 2,
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=800&q=80",
  },
  {
    id: "fresh-salad",
    name: "Fresh Salad",
    description: "Light crunch on the side.",
    category: "Light Bites and Sides",
    price: 8,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
  },

  // COMING SOON BURGERS
  {
    id: "classic-chicken-burger",
    name: "Classic Chicken Burger",
    description: "Crispy chicken, fresh lettuce, signature sauce, soft bun.",
    category: "Coming Soon Burgers and Fast Food",
    price: 25,
    comingSoon: true,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
  },
  {
    id: "zinger-burger",
    name: "Zinger Style Burger",
    description: "Extra crunchy, spicy, and loaded with sauce.",
    category: "Coming Soon Burgers and Fast Food",
    price: 28,
    spiceLevel: "hot",
    comingSoon: true,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80",
  },
  {
    id: "beef-burger",
    name: "Beef Burger",
    description: "Juicy beef patty with onions, pickles, and burger sauce.",
    category: "Coming Soon Burgers and Fast Food",
    price: 32,
    comingSoon: true,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&q=80",
  },
  {
    id: "chicken-cheese-burger",
    name: "Chicken Cheese Burger",
    description: "Melted cheese, crispy chicken, creamy sauce.",
    category: "Coming Soon Burgers and Fast Food",
    price: 30,
    dietary: ["Contains dairy"],
    comingSoon: true,
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=80",
  },
  {
    id: "loaded-fries",
    name: "Loaded Fries",
    description: "Fries topped with sauce, cheese, and optional chicken chunks.",
    category: "Coming Soon Burgers and Fast Food",
    price: 20,
    comingSoon: true,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80"
  },
  {
    id: "club-sandwich",
    name: "Club Sandwich",
    description: "Layered, toasted, and filling.",
    category: "Coming Soon Burgers and Fast Food",
    price: 22,
    comingSoon: true,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&q=80",
  },
];

export const categories = [
  "Chai and Tea",
  "Parathas",
  "Tea Time Snacks",
  "Light Bites and Sides",
  "Coming Soon Burgers and Fast Food",
];

export const bestSellers = menuItems.filter((item) =>
  ["doodh-patti", "aloo-paratha", "anda-paratha", "samosa", "masala-chai", "cheese-paratha"].includes(item.id),
);
