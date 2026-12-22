import { ABOUT_SHOP_IMAGE } from '../data/shopData';
import { ResilientImage } from './ResilientImage';

const HIGHLIGHTS = [
  {
    icon: 'fa-solid fa-seedling',
    title: 'Wholesome, Honest Ingredients',
    detail: 'Every food and treat bag is vetted to be free from fillers, dyes, and mystery by-products.',
    tone: 'bg-[#E2F1EA] text-[#245746]',
  },
  {
    icon: 'fa-solid fa-hand-holding-heart',
    title: 'Fear-Free, Compassionate Care',
    detail: 'Trained caregivers work patiently at your pet’s pace—never rushed and never loud.',
    tone: 'bg-[#FCE8DC] text-[#8C472D]',
  },
  {
    icon: 'fa-solid fa-user-doctor',
    title: 'Guided by Veterinary Specialists',
    detail: 'From puppy nutrition to senior joint comfort, our staff gives practical everyday guidance.',
    tone: 'bg-[#EDE7F6] text-[#544075]',
  },
];

export function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        <div className="lg:col-span-6">
          <div className="w-full aspect-[4/3] lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden border border-[#E8DFD5] bg-[#F6EDE2]">
            <ResilientImage
              src={ABOUT_SHOP_IMAGE}
              alt="Calm golden retriever sitting beside wooden shelves inside the sunlit Pawfect pet store"
              fallbackLabel="About Pawfect"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-[13px] font-medium text-[#544075] mb-2">
            About us
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.15] font-semibold text-[#242029] [text-wrap:balance] mb-4">
            Built by pet parents who wanted calmer, cleaner everyday care
          </h2>
          <p className="text-base leading-[1.65] text-[#5E5766] max-w-[54ch] mb-8">
            Founded in 2019, Pawfect brings together a neighborhood nutrition shop,
            curated accessories, and gentle wellness services under one bright roof.
            Whether you are bringing home a first puppy or caring for a senior cat,
            we are here with trusted products and warm support.
          </p>

          <div className="space-y-5">
            {HIGHLIGHTS.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <span
                  className={`w-10 h-10 rounded-lg inline-flex items-center justify-center shrink-0 mt-0.5 ${item.tone}`}
                >
                  <i className={item.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-[#242029] mb-0.5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.55] text-[#5E5766]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
