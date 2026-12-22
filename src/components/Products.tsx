import { useMemo } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/shopData';
import { CategoryId, Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductsProps {
  activeCategory: CategoryId;
  onCategoryChange: (category: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function Products({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}: ProductsProps) {
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.categoryName.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="shop"
      className="bg-[#FFFFFF] border-t border-b border-[#E8DFD5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E8DFD5]">
          <div>
            <p className="text-[13px] font-medium text-[#245746] mb-2">
              Handpicked essentials
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-semibold text-[#242029]">
              Featured Products
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative">
              <i
                className="fa-solid fa-magnifying-glass text-[#5E5766] text-xs absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products..."
                aria-label="Filter featured products by name"
                className="w-full sm:w-56 pl-9 pr-3 py-2 min-h-[40px] text-sm bg-[#FDF8F2] border border-[#E8DFD5] rounded-md text-[#242029] placeholder:text-[#867E8F] focus:bg-[#FFFFFF] focus:border-[#2E5E4E] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex items-center gap-2 overflow-x-auto py-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onCategoryChange('all')}
            className={`px-4 py-2 text-[13px] font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#2E5E4E] text-[#FFFFFF] border-[#2E5E4E]'
                : 'bg-[#FDF8F2] text-[#5E5766] border-[#E8DFD5] hover:text-[#242029] hover:bg-[#FCE8DC]/50'
            }`}
          >
            All ({PRODUCTS.length})
          </button>

          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category.id)}
                className={`px-4 py-2 text-[13px] font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#2E5E4E] text-[#FFFFFF] border-[#2E5E4E]'
                    : 'bg-[#FDF8F2] text-[#5E5766] border-[#E8DFD5] hover:text-[#242029] hover:bg-[#EDE7F6]/60'
                }`}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-[#FDF8F2] rounded-xl border border-[#E8DFD5]">
            <i
              className="fa-solid fa-paw text-3xl text-[#B8ABC9] mb-3"
              aria-hidden="true"
            />
            <h3 className="font-display text-xl font-semibold text-[#242029] mb-2">
              No matching products found
            </h3>
            <p className="text-sm text-[#5E5766] mb-5">
              Try a different keyword or view every category.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onSearchChange('');
              }}
              className="px-5 py-2.5 text-sm font-medium text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md transition-colors cursor-pointer"
            >
              Show all products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const fullStars = Math.round(product.rating);

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-[#FDF8F2] border border-[#E8DFD5] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6EDE2]">
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      aria-pressed={isWishlisted}
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full inline-flex items-center justify-center border shadow-xs transition-all duration-150 cursor-pointer hover:scale-105 ${
                        isWishlisted
                          ? 'bg-[#FCE8DC] border-[#E8B79E] text-[#B8432E]'
                          : 'bg-[#FFFFFF]/95 border-[#E8DFD5] text-[#5E5766] hover:text-[#B8432E]'
                      }`}
                    >
                      <i
                        className={
                          isWishlisted
                            ? 'fa-solid fa-heart text-sm'
                            : 'fa-regular fa-heart text-sm'
                        }
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[#5E5766] mb-2">
                      <span>
                        {product.categoryName} · {product.unit}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 tabular-nums text-[#242029] font-medium shrink-0"
                        aria-label={`Rated ${product.rating} out of 5`}
                      >
                        <i
                          className="fa-solid fa-star text-[#C9822D] text-[11px]"
                          aria-hidden="true"
                        />
                        {product.rating.toFixed(1)}
                      </span>
                    </div>

                    <h3 className="font-display text-[19px] leading-[1.28] font-semibold text-[#242029] mb-2">
                      {product.name}
                    </h3>

                    <p className="text-[13.5px] leading-[1.55] text-[#5E5766] mb-4 flex-1">
                      {product.description}
                    </p>

                    <div className="flex items-center gap-1 text-[11px] text-[#C9822D] mb-4">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <i
                          key={idx}
                          className={
                            idx < fullStars
                              ? 'fa-solid fa-star'
                              : 'fa-regular fa-star text-[#D1C7BA]'
                          }
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-1.5 text-[12px] text-[#5E5766] tabular-nums">
                        ({product.reviewsCount} reviews)
                      </span>
                    </div>

                    <div className="pt-4 border-t border-[#E8DFD5] flex items-center justify-between gap-3">
                      <span className="text-lg font-semibold text-[#242029] tabular-nums">
                        ${product.price.toFixed(2)}
                      </span>

                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-[13px] font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <i className="fa-solid fa-cart-plus text-xs" aria-hidden="true" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
