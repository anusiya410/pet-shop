import { useEffect, useState } from 'react';
import { CartItem, Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  wishlistProducts: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

const FREE_SHIPPING_THRESHOLD = 60;

export function CartDrawer({
  open,
  items,
  wishlistProducts,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onAddToCart,
  onToggleWishlist,
}: CartDrawerProps) {
  const [tab, setTab] = useState<'cart' | 'wishlist'>('cart');
  const [orderPlacedRef, setOrderPlacedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open && orderPlacedRef) {
      setOrderPlacedRef(null);
    }
  }, [open, orderPlacedRef]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD);

  const handleCheckout = () => {
    const ref = `PW-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderPlacedRef(ref);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#242029]/40 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart and wishlist"
    >
      <div
        className="w-full max-w-md h-full bg-[#FDF8F2] border-l border-[#E8DFD5] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 h-16 bg-[#FFFFFF] border-b border-[#E8DFD5] flex items-center justify-between shrink-0">
          <div className="inline-flex items-center gap-1 p-1 bg-[#F6EDE2] rounded-lg">
            <button
              type="button"
              onClick={() => setTab('cart')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                tab === 'cart'
                  ? 'bg-[#FFFFFF] text-[#242029] shadow-xs'
                  : 'text-[#5E5766] hover:text-[#242029]'
              }`}
            >
              Cart ({totalCount})
            </button>
            <button
              type="button"
              onClick={() => setTab('wishlist')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                tab === 'wishlist'
                  ? 'bg-[#FFFFFF] text-[#242029] shadow-xs'
                  : 'text-[#5E5766] hover:text-[#242029]'
              }`}
            >
              Wishlist ({wishlistProducts.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-md text-[#242029] hover:bg-[#F6EDE2] inline-flex items-center justify-center cursor-pointer"
          >
            <i className="fa-solid fa-xmark text-base" aria-hidden="true" />
          </button>
        </div>

        {tab === 'cart' ? (
          orderPlacedRef ? (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
              <span className="w-14 h-14 rounded-full bg-[#E2F1EA] text-[#245746] inline-flex items-center justify-center mb-4">
                <i className="fa-solid fa-check text-2xl" aria-hidden="true" />
              </span>
              <p className="text-xs font-medium text-[#5E5766] tabular-nums mb-1">
                Order {orderPlacedRef}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#242029] mb-2">
                Order Confirmed
              </h3>
              <p className="text-sm text-[#5E5766] leading-[1.6] max-w-[30ch] mb-6">
                Your Pawfect basket is being packed with care. Thank you for
                shopping with us!
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {items.length > 0 && (
                <div className="px-5 py-3.5 bg-[#E2F1EA]/65 border-b border-[#C5DFD3]">
                  <p className="text-[13px] text-[#245746] mb-2">
                    {remaining === 0 ? (
                      <span className="font-semibold">
                        Free delivery unlocked on this order!
                      </span>
                    ) : (
                      <>
                        Add{' '}
                        <span className="font-semibold tabular-nums">
                          ${remaining.toFixed(2)}
                        </span>{' '}
                        more for free delivery.
                      </>
                    )}
                  </p>
                  <div className="h-1.5 w-full bg-[#FFFFFF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#2E5E4E] origin-left transition-transform duration-300"
                      style={{ transform: `scaleX(${progress})` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex-1 overflow-y-auto px-5 py-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <span className="w-12 h-12 rounded-full bg-[#FCE8DC] text-[#8C472D] inline-flex items-center justify-center mb-4">
                      <i className="fa-solid fa-bag-shopping text-lg" aria-hidden="true" />
                    </span>
                    <p className="font-display text-xl font-semibold text-[#242029] mb-2">
                      Your cart is empty
                    </p>
                    <p className="text-sm text-[#5E5766] max-w-[26ch] mb-6">
                      Add tasty meals, cozy toys, or gentle care essentials to get started.
                    </p>
                    <a
                      href="#shop"
                      onClick={onClose}
                      className="px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md transition-colors"
                    >
                      Explore Products
                    </a>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {items.map(({ product, quantity }) => (
                      <li
                        key={product.id}
                        className="flex gap-3.5 bg-[#FFFFFF] border border-[#E8DFD5] rounded-xl p-3"
                      >
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F6EDE2] shrink-0">
                          <ResilientImage
                            src={product.image}
                            alt={product.imageAlt}
                            fallbackLabel={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold text-[#242029] leading-snug line-clamp-2">
                              {product.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              aria-label={`Remove ${product.name}`}
                              className="text-[#867E8F] hover:text-[#B8432E] p-1 cursor-pointer shrink-0"
                            >
                              <i className="fa-regular fa-trash-can text-xs" aria-hidden="true" />
                            </button>
                          </div>
                          <p className="text-[12px] text-[#5E5766] mb-2">
                            {product.unit}
                          </p>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#E8DFD5] rounded-md bg-[#FDF8F2]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="w-7 h-7 inline-flex items-center justify-center text-[#242029] hover:bg-[#FCE8DC] rounded-l-md cursor-pointer"
                              >
                                <i className="fa-solid fa-minus text-[10px]" aria-hidden="true" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="w-7 h-7 inline-flex items-center justify-center text-[#242029] hover:bg-[#E2F1EA] rounded-r-md cursor-pointer"
                              >
                                <i className="fa-solid fa-plus text-[10px]" aria-hidden="true" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-[#242029] tabular-nums">
                              ${(product.price * quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <div className="p-5 bg-[#FFFFFF] border-t border-[#E8DFD5] space-y-3">
                  <div className="flex justify-between text-sm text-[#5E5766]">
                    <span>Shipping</span>
                    <span className="tabular-nums font-medium text-[#242029]">
                      {remaining === 0 ? 'Free' : '$5.00'}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#242029] pt-2 border-t border-[#F0E9E1]">
                    <span>Total</span>
                    <span className="tabular-nums">
                      ${(subtotal + (remaining === 0 ? 0 : 5)).toFixed(2)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="w-full py-3 min-h-[44px] text-sm font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md transition-colors cursor-pointer"
                  >
                    Place Demo Order
                  </button>
                </div>
              )}
            </>
          )
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-4">
            {wishlistProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <span className="w-12 h-12 rounded-full bg-[#EDE7F6] text-[#544075] inline-flex items-center justify-center mb-4">
                  <i className="fa-regular fa-heart text-lg" aria-hidden="true" />
                </span>
                <p className="font-display text-xl font-semibold text-[#242029] mb-2">
                  No saved items yet
                </p>
                <p className="text-sm text-[#5E5766] max-w-[26ch]">
                  Tap the heart icon on any product to save it here for later.
                </p>
              </div>
            ) : (
              <ul className="space-y-4">
                {wishlistProducts.map((product) => (
                  <li
                    key={product.id}
                    className="flex gap-3.5 bg-[#FFFFFF] border border-[#E8DFD5] rounded-xl p-3"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F6EDE2] shrink-0">
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <p className="text-sm font-semibold text-[#242029] leading-snug line-clamp-2">
                        {product.name}
                      </p>
                      <p className="text-sm font-semibold text-[#242029] tabular-nums mt-0.5 mb-2">
                        ${product.price.toFixed(2)}
                      </p>
                      <div className="mt-auto flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onAddToCart(product);
                            setTab('cart');
                          }}
                          className="flex-1 px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md cursor-pointer"
                        >
                          Move to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(product)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="px-2.5 py-1.5 text-xs text-[#B8432E] bg-[#FCE8DC] hover:bg-[#F7D7C5] rounded-md cursor-pointer"
                        >
                          <i className="fa-solid fa-heart" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
