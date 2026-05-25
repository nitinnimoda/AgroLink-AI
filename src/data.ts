import { Product } from "./types";

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Organic Heirloom Tomatoes",
    farmerId: "f1",
    farmerName: "Green Valley Farms",
    price: 350,
    category: "Vegetables",
    imageUrl: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    organic: true,
    stock: 50,
    description: "Deep red, juice heirlooms harvested only 4 hours before delivery."
  },
  {
    id: "p2",
    name: "Golden Honey Mangoes",
    farmerId: "f2",
    farmerName: "Tropical Sun Estates",
    price: 650,
    category: "Fruits",
    imageUrl: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    organic: true,
    stock: 30,
    description: "Naturally ripened under the California sun. Limited seasonal stock."
  },
  {
    id: "p3",
    name: "Artisanal Sourdough Spread",
    farmerId: "f3",
    farmerName: "The Local Bakery",
    price: 950,
    category: "Dairy",
    imageUrl: "https://images.unsplash.com/photo-1621814648196-0ef5728a55ed?auto=format&fit=crop&q=80&w=800",
    rating: 4.7,
    organic: false,
    stock: 15,
    description: "Hand-churned butter with fermented sourdough starter bits."
  },
  {
    id: "p4",
    name: "Ancient Grains Mix",
    farmerId: "f4",
    farmerName: "Heritage Plains",
    price: 1200,
    category: "Grains",
    imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    organic: true,
    stock: 100,
    description: "A superfood blend of quinoa, amaranth, and wild black rice."
  },
  {
    id: "p5",
    name: "Fresh Baby Spinach",
    farmerId: "f1",
    farmerName: "Green Valley Farms",
    price: 250,
    category: "Vegetables",
    imageUrl: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800",
    rating: 4.6,
    organic: true,
    stock: 80,
    description: "Triple-washed, tender baby spinach leaves rich in iron."
  },
  {
    id: "p6",
    name: "Blueberry Bliss Basket",
    farmerId: "f5",
    farmerName: "Berry Hills",
    price: 520,
    category: "Fruits",
    imageUrl: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&q=80&w=800",
    rating: 5.0,
    organic: true,
    stock: 45,
    description: "Wild berries picked at the peak of sweetness."
  },
  {
    id: "p7",
    name: "Pure A2 Cow Milk",
    farmerId: "f3",
    farmerName: "River Farm Dairy",
    price: 85,
    category: "Dairy",
    imageUrl: "https://images.unsplash.com/photo-1550583724-1255818c0533?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    organic: true,
    stock: 200,
    description: "Fresh, unadulterated A2 milk from grass-fed cows, delivered within 6 hours."
  }
];
