export interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  description?: string;
}

export const products: Product[] = [
  {
    id: "1",
    title: "Classic Leather Watch",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
    description: "Timeless design with genuine leather strap.",
  },
  {
    id: "2",
    title: "Minimalist Backpack",
    price: 79.5,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
    description: "Lightweight and durable for everyday use.",
  },
  {
    id: "3",
    title: "Wireless Earbuds Pro",
    price: 129.0,
    image: "https://images.unsplash.com/photo-1598331668826-20cecc596b86?w=600&h=600&fit=crop",
    description: "Crystal-clear sound and 24hr battery.",
  },
  {
    id: "4",
    title: "Ceramic Coffee Set",
    price: 45.0,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&h=600&fit=crop",
    description: "Handcrafted ceramic mug and saucer.",
  },
  {
    id: "5",
    title: "Soft Cotton Hoodie",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop",
    description: "Organic cotton, relaxed fit.",
  },
  {
    id: "6",
    title: "Desk Lamp LED",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=600&fit=crop",
    description: "Adjustable brightness, modern design.",
  },
];
