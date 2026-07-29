'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import Cart from '@/components/Cart';
import Footer from '@/components/Footer';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  emoji: string;
  badge?: string;
}

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    category: 'electronics',
    price: 129.99,
    emoji: '🎧',
    badge: 'Sale',
  },
  {
    id: 2,
    name: 'Casual Cotton T-Shirt',
    category: 'fashion',
    price: 29.99,
    emoji: '👕',
  },
  {
    id: 3,
    name: 'Running Shoes',
    category: 'sports',
    price: 89.99,
    emoji: '👟',
    badge: 'New',
  },
  {
    id: 4,
    name: 'Stainless Steel Watch',
    category: 'electronics',
    price: 199.99,
    emoji: '⌚',
  },
  {
    id: 5,
    name: 'Denim Jeans',
    category: 'fashion',
    price: 59.99,
    emoji: '👖',
  },
  {
    id: 6,
    name: 'Yoga Mat',
    category: 'sports',
    price: 34.99,
    emoji: '🧘',
    badge: 'Sale',
  },
  {
    id: 7,
    name: 'Coffee Maker',
    category: 'home',
    price: 79.99,
    emoji: '☕',
  },
  {
    id: 8,
    name: 'Leather Jacket',
    category: 'fashion',
    price: 199.99,
    emoji: '🧥',
    badge: 'Hot',
  },
  {
    id: 9,
    name: 'Bluetooth Speaker',
    category: 'electronics',
    price: 59.99,
    emoji: '🔊',
  },
  {
    id: 10,
    name: 'Throw Pillow Set',
    category: 'home',
    price: 44.99,
    emoji: '🛋️',
  },
  {
    id: 11,
    name: 'Dumbbells Set',
    category: 'sports',
    price: 149.99,
    emoji: '🏋️',
    badge: 'Sale',
  },
  {
    id: 12,
    name: 'Wall Art Canvas',
    category: 'home',
    price: 59.99,
    emoji: '🖼️',
  },
];

const categories = ['all', 'fashion', 'electronics', 'home', 'sports'];

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProducts =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.category === activeFilter);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: number, change: number) => {
    setCart((prevCart) => {
      const updated = prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + change } : item
      );
      return updated.filter((item) => item.quantity > 0);
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

      {/* Hero */}
      <Hero />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1">
        {/* Featured Products */}
        <section>
          <h2 className="text-4xl font-bold font-rubik mb-4 text-[#14532D]">
            Featured Products
          </h2>

          {/* Filters */}
          <div className="flex gap-4 mb-8 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 border-2 rounded-lg transition-all duration-150 font-medium cursor-pointer ${
                  activeFilter === category
                    ? 'bg-[#15803D] text-white border-[#15803D]'
                    : 'bg-white text-gray-900 border-[#BBF7D0] hover:bg-[#F0FDF4] hover:border-[#15803D]'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        {/* Best Sellers */}
        <section className="mt-16">
          <h2 className="text-4xl font-bold font-rubik mb-8 text-[#14532D]">
            Best Sellers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Cart Sidebar */}
      <Cart
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
