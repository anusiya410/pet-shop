import { CATEGORIES } from '../data/shopData';
import { CategoryId } from '../types';

interface CategoriesProps {
  activeCategory: CategoryId;
  onSelectCategory: (categoryId: Exclude<CategoryId, 'all'>) => void;
}

export function Categories({ activeCategory, onSelectCategory }: CategoriesProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-[13px] font-medium text-[#8C472D] mb-2">
            Browse by aisle
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-semibold text-[#242029]">
            Shop by Category
          </h2>
        </div>
        <p className="text-sm text-[#5E5766] max-w-[40ch]">
          Pick a category below to jump straight to matching favorites.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className={`group text-left p-5 rounded-xl border transition-all duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E4E] ${
                category.bgClass
              } ${
                isSelected
                  ? 'border-[#2E5E4E] ring-1 ring-[#2E5E4E]'
                  : category.borderClass
              }`}
            >
              <span
                className={`w-11 h-11 rounded-lg inline-flex items-center justify-center mb-4 border border-black/5 transition-transform duration-200 group-hover:scale-105 ${category.iconBgClass} ${category.iconColorClass}`}
              >
                <i className={`${category.icon} text-lg`} aria-hidden="true" />
              </span>
              <h3 className="font-display text-[17px] font-semibold text-[#242029] leading-snug mb-1">
                {category.name}
              </h3>
              <p className="text-[12px] leading-[1.45] text-[#5E5766]">
                {category.subtitle}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
