
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";

function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
}) {
  const subtotal = cartItems.reduce((total, item) => {
    const price = Number(String(item.price).replace(/[^0-9.]/g, "")) || 0;
    return total + price * item.quantity;
  }, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Overlay */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close shopping cart"
        className="absolute inset-0 h-full w-full bg-brand-navy/40 backdrop-blur-[2px]"
      />

      {/* Cart Panel */}
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E9E1E8] px-5 py-5 sm:px-7">
          <div className="flex items-center gap-3">
            <ShoppingBag size={21} className="text-brand-navy" />
            <div>
              <h2 className="text-lg font-semibold text-brand-navy">
                Your Bag
              </h2>
              <p className="text-xs text-text-muted">
                {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F2F5] text-brand-navy transition-colors hover:bg-[#FFE477]"
          >
            <X size={19} />
          </button>
        </div>

        {/* Products */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#F5ECF2]">
                <ShoppingBag size={32} className="text-[#A77D91]" />
              </div>

              <h3 className="text-lg font-semibold text-brand-navy">
                Your bag is empty
              </h3>

              <p className="mt-2 max-w-[240px] text-sm leading-6 text-text-muted">
                Discover your favorite beauty essentials and add them to your bag.
              </p>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-brand-navy px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#FFE477] hover:text-brand-navy"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {cartItems.map((item) => {
                const price =
                  Number(String(item.price).replace(/[^0-9.]/g, "")) || 0;

                return (
                  <div
                    key={item.id}
                    className="flex gap-4 border-b border-[#E9E1E8] pb-5"
                  >
                    <div className="flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F8F4F7]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="line-clamp-2 text-sm font-semibold text-brand-navy">
                        {item.name}
                      </h3>

                      {item.shade && (
                        <p className="mt-1 text-xs text-text-muted">
                          {item.shade}
                        </p>
                      )}

                      <p className="mt-2 text-sm font-bold text-brand-navy">
                        ${price.toFixed(2)}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center gap-3 rounded-full border border-[#E9E1E8] px-2 py-1">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.id, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="text-brand-navy hover:text-[#A77D91]"
                          >
                            <Minus size={13} />
                          </button>

                          <span className="min-w-4 text-center text-xs font-semibold text-brand-navy">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="text-brand-navy hover:text-[#A77D91]"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#A77D91] transition-colors hover:text-brand-red"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-[#E9E1E8] bg-white px-5 py-5 sm:px-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-text-muted">
                Subtotal
              </span>

              <span className="text-lg font-bold text-brand-navy">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <p className="mb-4 text-[11px] leading-5 text-text-muted">
              Delivery fees are calculated separately.
            </p>

            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-full bg-brand-navy px-5 py-3.5 text-xs font-semibold text-white opacity-60"
            >
              Checkout Coming Soon
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
