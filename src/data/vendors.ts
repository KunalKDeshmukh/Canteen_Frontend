export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  desc: string;
  image: string;
  veg: boolean;
  bestseller?: boolean;
  rating: number;
};

export type Vendor = {
  id: string;
  name: string;
  tagline: string;
  cuisines: string[];
  rating: number;
  ratingCount: number;
  deliveryTime: number; // minutes
  costForTwo: number;
  location: string;
  banner: string;
  logo: string;
  offer?: string;
  isPromoted?: boolean;
  items: MenuItem[];
};

export const vendors: Vendor[] = [
  {
    id: "south-central",
    name: "South Central",
    tagline: "Authentic South Indian tiffins & filter coffee",
    cuisines: ["South Indian", "Breakfast", "Beverages"],
    rating: 4.4,
    ratingCount: 1240,
    deliveryTime: 12,
    costForTwo: 120,
    location: "Ground Floor, Block A",
    banner: "https://commons.wikimedia.org/wiki/Special:FilePath/Masala_dosa_01.jpg?width=800",
    logo: "🥞",
    offer: "20% OFF up to ₹40",
    isPromoted: true,
    items: [
      { id: "sc-1", name: "Idli Sambar", category: "Breakfast", price: 30, desc: "2 soft idlis with fresh sambar and coconut chutney", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Idli_Sambar.JPG?width=400", veg: true, bestseller: true, rating: 4.5 },
      { id: "sc-2", name: "Masala Dosa", category: "Breakfast", price: 50, desc: "Crispy dosa with spiced potato filling and chutneys", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Masala_dosa_01.jpg?width=400", veg: true, bestseller: true, rating: 4.6 },
      { id: "sc-3", name: "Poha", category: "Breakfast", price: 25, desc: "Flattened rice with peanuts, onion, and curry leaves", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kanda_poha.jpg?width=400", veg: true, rating: 4.1 },
      { id: "sc-4", name: "Uttapam", category: "Breakfast", price: 45, desc: "Thick savoury pancake topped with onion and tomato", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Uttapam.jpg?width=400", veg: true, rating: 4.2 },
      { id: "sc-5", name: "Filter Coffee", category: "Beverages", price: 15, desc: "Strong South Indian filter coffee with frothy milk", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Filter_Coffee.jpg?width=400", veg: true, bestseller: true, rating: 4.7 },
      { id: "sc-6", name: "Rava Kesari", category: "Breakfast", price: 20, desc: "Sweet semolina pudding with ghee and cashews", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sooji_Halwa_(Rava_Sheera).jpg?width=400", veg: true, rating: 4.0 },
      { id: "sc-7", name: "Chicken Chettinad", category: "Main Course", price: 95, desc: "Fiery Chettinad-style chicken curry with roasted spices", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_Chettinad.jpg?width=400", veg: false, bestseller: true, rating: 4.6 },
      { id: "sc-9", name: "Fish Fry", category: "Main Course", price: 90, desc: "Pan-seared fish marinated in South Indian masala", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Fish_fry.jpg?width=400", veg: false, rating: 4.3 },
    ],
  },
  {
    id: "snack-shack",
    name: "Snack Shack",
    tagline: "Quick bites & street-style snacks between classes",
    cuisines: ["Street Food", "Snacks", "Fast Food"],
    rating: 4.2,
    ratingCount: 890,
    deliveryTime: 8,
    costForTwo: 100,
    location: "1st Floor, Block B",
    banner: "https://commons.wikimedia.org/wiki/Special:FilePath/Samosa.JPG?width=800",
    logo: "🥟",
    offer: "Flat ₹15 OFF above ₹80",
    items: [
      { id: "ss-1", name: "Vada Pav", category: "Snacks", price: 20, desc: "Mumbai's iconic spiced potato fritter in a soft bun", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vada_Pav.jpg?width=400", veg: true, bestseller: true, rating: 4.4 },
      { id: "ss-2", name: "Samosa", category: "Snacks", price: 15, desc: "Crispy pastry filled with spiced peas and potato", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Samosa.JPG?width=400", veg: true, bestseller: true, rating: 4.3 },
      { id: "ss-3", name: "Bread Pakora", category: "Snacks", price: 25, desc: "Bread dipped in chickpea batter, deep fried golden", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bread_pakora.jpg?width=400", veg: true, rating: 4.0 },
      { id: "ss-4", name: "Pav Bhaji", category: "Main Course", price: 40, desc: "Spiced mashed vegetable curry with buttered pav", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pav_Bhaji.jpg?width=400", veg: true, bestseller: true, rating: 4.5 },
      { id: "ss-5", name: "Cheese Maggi", category: "Snacks", price: 35, desc: "Loaded instant noodles with melted cheese", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Maggi_noodles.jpg?width=400", veg: true, rating: 4.3 },
      { id: "ss-6", name: "French Fries", category: "Snacks", price: 45, desc: "Crispy golden fries with peri-peri seasoning", image: "https://commons.wikimedia.org/wiki/Special:FilePath/French_Fries.JPG?width=400", veg: true, rating: 4.1 },
      { id: "ss-7", name: "Chicken Roll", category: "Snacks", price: 55, desc: "Spiced shredded chicken wrapped in a soft paratha", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_Kathi_Roll_%285646735923%29.jpg?width=400", veg: false, bestseller: true, rating: 4.5 },
      { id: "ss-8", name: "Egg Bhurji Pav", category: "Snacks", price: 40, desc: "Spiced scrambled eggs served with buttered pav", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Egg-bhurji.jpg?width=400", veg: false, rating: 4.2 },
      { id: "ss-9", name: "Chicken 65", category: "Snacks", price: 65, desc: "Deep-fried spicy chicken bites, a South Indian favourite", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_65.jpg?width=400", veg: false, bestseller: true, rating: 4.6 },
    ],
  },
  {
    id: "spice-junction",
    name: "Spice Junction",
    tagline: "Wholesome North Indian thalis & curries",
    cuisines: ["North Indian", "Main Course", "Punjabi"],
    rating: 4.5,
    ratingCount: 1560,
    deliveryTime: 15,
    costForTwo: 160,
    location: "Ground Floor, Block C",
    banner: "https://commons.wikimedia.org/wiki/Special:FilePath/Paneer_Butter_Masala.jpg?width=800",
    logo: "🍛",
    offer: "30% OFF up to ₹60",
    isPromoted: true,
    items: [
      { id: "sj-1", name: "Chole Bhature", category: "Main Course", price: 60, desc: "Spicy chickpea curry with two fluffy bhaturas", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chole_bhature.jpg?width=400", veg: true, bestseller: true, rating: 4.6 },
      { id: "sj-2", name: "Veg Biryani", category: "Main Course", price: 80, desc: "Fragrant basmati rice with vegetables and spices", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Veg_Kaju_Biryani.jpg?width=400", veg: true, bestseller: true, rating: 4.7 },
      { id: "sj-3", name: "Rajma Chawal", category: "Main Course", price: 55, desc: "Kidney bean curry served with steamed rice", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rajma_Chawal.JPG?width=400", veg: true, rating: 4.3 },
      { id: "sj-4", name: "Dal Tadka + Rice", category: "Main Course", price: 50, desc: "Yellow dal with smoky tempering, served with rice", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tadka_Dal.jpg?width=400", veg: true, rating: 4.2 },
      { id: "sj-5", name: "Paneer Butter Masala", category: "Main Course", price: 75, desc: "Creamy tomato-based paneer curry with 2 rotis", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Paneer_Butter_Masala.jpg?width=400", veg: true, bestseller: true, rating: 4.8 },
      { id: "sj-6", name: "Kadai Paneer + Naan", category: "Main Course", price: 80, desc: "Paneer with bell peppers in spicy kadai masala", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kadai_paneer_with_garlic_naan.jpg?width=400", veg: true, rating: 4.5 },
      { id: "sj-7", name: "Egg Curry + Rice", category: "Main Course", price: 65, desc: "Boiled eggs simmered in onion-tomato gravy", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Egg_curry.jpg?width=400", veg: false, rating: 4.3 },
      { id: "sj-8", name: "Butter Chicken + Naan", category: "Main Course", price: 120, desc: "Creamy tomato-butter chicken curry with naan", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Butter_chicken.jpg?width=400", veg: false, bestseller: true, rating: 4.8 },
      { id: "sj-9", name: "Chicken Biryani", category: "Main Course", price: 110, desc: "Fragrant basmati rice layered with spiced chicken", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyderabadi_Biryani.jpg?width=400", veg: false, bestseller: true, rating: 4.7 },
      { id: "sj-11", name: "Tandoori Chicken (Half)", category: "Main Course", price: 130, desc: "Char-grilled chicken marinated in yogurt and spices", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tandoori_chicken.jpg?width=400", veg: false, bestseller: true, rating: 4.7 },
    ],
  },
  {
    id: "chai-point",
    name: "Chai Point Express",
    tagline: "Chai, coolers & light bites all day long",
    cuisines: ["Beverages", "Desserts", "Snacks"],
    rating: 4.3,
    ratingCount: 720,
    deliveryTime: 6,
    costForTwo: 60,
    location: "2nd Floor, Block A",
    banner: "https://commons.wikimedia.org/wiki/Special:FilePath/Masala_Chai.JPG?width=800",
    logo: "☕",
    offer: "Buy 1 Get 1 on Chai",
    items: [
      { id: "cp-1", name: "Chai", category: "Beverages", price: 10, desc: "Classic Indian spiced milk tea, freshly brewed", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Masala_Chai.JPG?width=400", veg: true, bestseller: true, rating: 4.6 },
      { id: "cp-2", name: "Cold Coffee", category: "Beverages", price: 30, desc: "Chilled blended coffee with milk and sugar", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Homemade_Cold_Coffee(Indian_Style)-_Kolkata.jpg?width=400", veg: true, bestseller: true, rating: 4.5 },
      { id: "cp-3", name: "Lassi", category: "Beverages", price: 25, desc: "Thick sweet yogurt drink, served chilled", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lassi.jpg?width=400", veg: true, rating: 4.4 },
      { id: "cp-4", name: "Fresh Lime Soda", category: "Beverages", price: 20, desc: "Refreshing lime juice with soda, sweet or salted", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nimbu_Soda_Or_Lemon_Soda.jpg?width=400", veg: true, rating: 4.2 },
      { id: "cp-5", name: "Gulab Jamun (2 pc)", category: "Desserts", price: 25, desc: "Soft milk dumplings soaked in rose-scented syrup", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gulab_Jamun.jpg?width=400", veg: true, rating: 4.5 },
      { id: "cp-6", name: "Biscuit Rusk (4 pc)", category: "Snacks", price: 15, desc: "Crunchy toasted rusk, perfect with chai", image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D9%82%D8%B1%D8%B4%D9%84%D8%A9%D8%8C_%D8%A8%D9%82%D8%B3%D9%85%D8%A7%D8%B7%D8%8C_Cake_Rusk.jpg?width=400", veg: true, rating: 4.0 },
      { id: "cp-7", name: "Egg Puff", category: "Snacks", price: 25, desc: "Flaky pastry puff stuffed with spiced boiled egg", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Egg_puff.jpg?width=400", veg: false, bestseller: true, rating: 4.3 },
    ],
  },
];

export function getVendorById(id: string): Vendor | undefined {
  return vendors.find((v) => v.id === id);
}

export function getAllItems(): (MenuItem & { vendorId: string; vendorName: string })[] {
  return vendors.flatMap((v) =>
    v.items.map((item) => ({ ...item, vendorId: v.id, vendorName: v.name }))
  );
}

export const allCuisines = Array.from(new Set(vendors.flatMap((v) => v.cuisines)));
