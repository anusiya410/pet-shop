import { WHY_CHOOSE_US } from '../data/shopData';

export function WhyChooseUs() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-[13px] font-medium text-[#245746] mb-2">
          The Pawfect promise
        </p>
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] font-semibold text-[#242029]">
          Why Choose Us
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {WHY_CHOOSE_US.map((pillar) => (
          <div
            key={pillar.id}
            className="bg-[#FFFFFF] border border-[#E8DFD5] rounded-xl p-6 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
          >
            <span
              className={`w-12 h-12 rounded-full inline-flex items-center justify-center mb-4 ${pillar.toneClass}`}
            >
              <i className={`${pillar.icon} text-lg`} aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-semibold text-[#242029] mb-2">
              {pillar.title}
            </h3>
            <p className="text-sm leading-[1.6] text-[#5E5766]">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
