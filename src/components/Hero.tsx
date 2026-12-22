import { HERO_DOG_CAT_IMAGE } from '../data/shopData';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-[#FDF8F2] via-[#FCE8DC]/35 to-[#E2F1EA]/40 border-b border-[#E8DFD5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] font-medium text-[#544075] mb-4">
              <span>Pawfect – Pet Care &amp; Shop</span>
              <span aria-hidden="true" className="mx-2 text-[#B8ABC9]">
                ·
              </span>
              <span>Nutrition, Toys &amp; Wellness</span>
            </p>

            <h1 className="font-display text-[clamp(2.3rem,4.3vw,3.75rem)] leading-[1.09] tracking-[-0.02em] font-semibold text-[#242029] [text-wrap:balance] mb-5">
              Everything Your Pet Needs, All in One Place!
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.65] text-[#5E5766] max-w-[52ch] mb-8">
              From wholesome small-batch meals and cozy everyday toys to gentle
              grooming and trusted vet care, we make looking after your dogs and
              cats simple, joyful, and reliable.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#shop"
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Shop Now</span>
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#242029] bg-[#FFFFFF] hover:bg-[#EDE7F6] border border-[#D9CFE8] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Services</span>
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E8DFD5] grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="font-display text-2xl font-semibold text-[#242029] tabular-nums">
                  4.9/5
                </p>
                <p className="text-[12px] text-[#5E5766]">Customer rating</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#242029] tabular-nums">
                  12k+
                </p>
                <p className="text-[12px] text-[#5E5766]">Happy pets served</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#242029] tabular-nums">
                  Same Day
                </p>
                <p className="text-[12px] text-[#5E5766]">Local delivery</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full aspect-[4/3] lg:h-full lg:min-h-[440px] rounded-xl overflow-hidden border border-[#E8DFD5] bg-[#FFFFFF] shadow-sm">
              <ResilientImage
                src={HERO_DOG_CAT_IMAGE}
                alt="Happy golden retriever puppy and fluffy cream kitten sitting side by side on a cream linen cushion"
                fallbackLabel="Pawfect – Pet Care & Shop"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
