import { REVIEWS } from '../data/shopData';
import { ResilientImage } from './ResilientImage';

export function Reviews() {
  return (
    <section className="bg-[#E2F1EA]/45 border-t border-b border-[#C5DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[13px] font-medium text-[#245746] mb-2">
              Happy tails
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-semibold text-[#242029]">
              Customer Reviews
            </h2>
          </div>
          <p className="text-sm text-[#5E5766] tabular-nums">
            Rated 4.9 / 5 across 480+ local pet parents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <figure
              key={review.id}
              className={`flex flex-col rounded-xl border p-6 sm:p-7 ${review.cardTint}`}
            >
              <div
                className="flex items-center gap-1 text-[#C9822D] text-xs mb-4"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <i key={idx} className="fa-solid fa-star" aria-hidden="true" />
                ))}
              </div>

              <blockquote className="text-[15px] leading-[1.65] text-[#242029] mb-6 flex-1">
                “{review.quote}”
              </blockquote>

              <figcaption className="pt-4 border-t border-[#F0E9E1] flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#E8DFD5] bg-[#FDF8F2] shrink-0">
                  <ResilientImage
                    src={review.avatar}
                    alt={review.avatarAlt}
                    fallbackLabel={review.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#242029] truncate">
                    {review.name}
                  </p>
                  <p className="text-[12px] text-[#5E5766] truncate">
                    {review.petInfo}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
