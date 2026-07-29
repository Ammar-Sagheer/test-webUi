'use client';

import { useState } from 'react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-100 bg-[#15803D] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center gap-8 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold cursor-pointer hover:scale-105 transition-transform duration-150 font-rubik">
          🛍️ ShopVibe
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <input
            type="search"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border-0 rounded-lg text-gray-900 outline-none focus:ring-4 focus:ring-white focus:ring-opacity-20 transition-all duration-150"
            aria-label="Search products"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-6 items-center">
          <button
            className="bg-white bg-opacity-10 border-0 text-white px-3 py-2 rounded-lg cursor-pointer transition-all duration-150 hover:bg-opacity-20 hover:translate-y-[-2px] text-xl flex items-center gap-2"
            aria-label="Favorites"
          >
            ❤️
          </button>
          <button
            onClick={onCartClick}
            className="bg-white bg-opacity-10 border-0 text-white px-3 py-2 rounded-lg cursor-pointer transition-all duration-150 hover:bg-opacity-20 hover:translate-y-[-2px] text-xl flex items-center gap-2 relative"
            aria-label="Shopping cart"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
