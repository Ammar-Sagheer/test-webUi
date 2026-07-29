'use client';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    category: string;
    price: number;
    emoji: string;
    badge?: string;
  };
  onAddToCart: (product: any) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md transition-all duration-250 cursor-pointer hover:shadow-lg hover:translate-y-[-8px] flex flex-col h-full">
      {/* Product Image */}
      <div className="w-full aspect-square bg-[#F0FDF4] flex items-center justify-center text-5xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-shimmer" />
        {product.emoji}
        {product.badge && (
          <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            {product.badge}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6 flex flex-col flex-1">
        <div className="text-[#0369A1] text-xs font-semibold text-transform uppercase tracking-wide mb-2">
          {product.category}
        </div>
        <h3 className="text-xl font-semibold font-rubik mb-2 text-gray-900">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 flex-1">
          High quality product with excellent reviews and fast shipping available.
        </p>

        {/* Rating */}
        <div className="flex gap-2 mb-4 text-sm">
          <span className="text-yellow-400">★★★★★</span>
          <span className="text-gray-500">(248 reviews)</span>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center gap-4">
          <div className="text-2xl font-bold font-rubik text-[#15803D]">
            ${product.price.toFixed(2)}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-[#0369A1] text-white px-5 py-2 rounded-lg cursor-pointer transition-all duration-150 font-semibold hover:bg-[#0284C7] hover:translate-y-[-2px] focus:outline-none focus:ring-2 focus:ring-[#15803D] focus:ring-offset-2"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
