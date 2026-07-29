'use client';

interface CartItem {
  id: number;
  name: string;
  price: number;
  emoji: string;
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: number, change: number) => void;
}

export default function Cart({ isOpen, items, onClose, onUpdateQuantity }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 animate-fadeIn"
          onClick={onClose}
        />
      )}

      {/* Cart Sidebar */}
      <aside
        className={`fixed right-0 top-0 w-96 h-screen bg-white shadow-lg z-50 flex flex-col overflow-y-auto transition-all duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-[#15803D] text-white p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Your Cart</h2>
          <button
            onClick={onClose}
            className="bg-white bg-opacity-20 border-0 text-white cursor-pointer text-2xl w-10 h-10 rounded-lg transition-all duration-150 hover:bg-opacity-30"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 p-6 overflow-y-auto">
          {items.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Your cart is empty
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-4 border-b border-gray-200 mb-4"
                >
                  <div className="w-20 h-20 bg-[#F0FDF4] rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
                    {item.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 mb-2">
                      {item.name}
                    </div>
                    <div className="text-[#0369A1] font-semibold mb-2">
                      ${item.price.toFixed(2)}
                    </div>
                    <div className="flex items-center gap-2 w-fit">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="bg-[#E8F0F1] border-0 w-6 h-6 rounded-sm cursor-pointer transition-all duration-150 hover:bg-[#BBF7D0] font-semibold"
                      >
                        −
                      </button>
                      <span className="text-sm">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="bg-[#E8F0F1] border-0 w-6 h-6 rounded-sm cursor-pointer transition-all duration-150 hover:bg-[#BBF7D0] font-semibold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t-2 border-[#E8F0F1] bg-[#F0FDF4]">
          <div className="flex justify-between mb-4 text-xl font-bold">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="w-full bg-[#15803D] text-white px-0 py-4 border-0 rounded-lg cursor-pointer font-semibold text-lg transition-all duration-200 hover:bg-[#15a34a] hover:translate-y-[-2px]">
            Proceed to Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
