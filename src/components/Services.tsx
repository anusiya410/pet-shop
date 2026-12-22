import { FormEvent, useState } from 'react';
import { GROOMING_STUDIO_IMAGE, SERVICES } from '../data/shopData';
import { PetService } from '../types';
import { ResilientImage } from './ResilientImage';

export function Services() {
  const [bookingService, setBookingService] = useState<PetService | null>(null);
  const [ownerName, setOwnerName] = useState('');
  const [petName, setPetName] = useState('');
  const [date, setDate] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const openBooking = (service: PetService) => {
    setBookingService(service);
    setConfirmedRef(null);
    setError('');
  };

  const closeBooking = () => {
    setBookingService(null);
    setOwnerName('');
    setPetName('');
    setDate('');
    setPhone('');
    setError('');
    setConfirmedRef(null);
  };

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (!ownerName.trim() || !petName.trim() || phone.trim().length < 7) {
      setError('Please enter your name, your pet’s name, and a valid phone number.');
      return;
    }
    setError('');
    setConfirmedRef(`PW-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <section
      id="services"
      className="bg-[#EDE7F6]/45 border-t border-b border-[#D9CFE8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#544075] mb-2">
              In-store care studio
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.15] font-semibold text-[#242029] [text-wrap:balance] mb-3">
              Pet Services Designed for Comfort
            </h2>
            <p className="text-base leading-[1.65] text-[#5E5766] max-w-[54ch]">
              From first-time puppy trims to overnight stays and wellness checkups,
              every appointment is paced gently around your companion.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#D9CFE8] bg-[#FFFFFF]">
              <ResilientImage
                src={GROOMING_STUDIO_IMAGE}
                alt="Groomer gently brushing a calm cream poodle-mix dog inside a bright sunlit studio"
                fallbackLabel="Pawfect Care Studio"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col bg-[#FFFFFF] border border-[#E8DFD5] rounded-xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <span
                className={`w-12 h-12 rounded-lg inline-flex items-center justify-center mb-5 ${service.toneClass}`}
              >
                <i className={`${service.icon} text-lg`} aria-hidden="true" />
              </span>

              <h3 className="font-display text-xl font-semibold text-[#242029] mb-1">
                {service.name}
              </h3>
              <p className="text-[13px] font-medium text-[#5E5766] tabular-nums mb-3">
                {service.priceLabel} · {service.duration}
              </p>

              <p className="text-sm leading-[1.6] text-[#5E5766] mb-5 flex-1">
                {service.description}
              </p>

              <ul className="space-y-1.5 text-[13px] text-[#242029] mb-6 pt-4 border-t border-[#F0E9E1]">
                {service.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <i
                      className="fa-solid fa-check text-[#2E5E4E] text-[11px] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => openBooking(service)}
                className="w-full px-4 py-2.5 min-h-[40px] text-[13px] font-semibold text-[#242029] bg-[#FDF8F2] hover:bg-[#2E5E4E] hover:text-[#FFFFFF] border border-[#E8DFD5] hover:border-[#2E5E4E] rounded-md transition-colors cursor-pointer"
              >
                Book Service
              </button>
            </article>
          ))}
        </div>
      </div>

      {bookingService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#242029]/45 backdrop-blur-[2px]"
          onClick={closeBooking}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-booking-title"
        >
          <div
            className="w-full max-w-md bg-[#FFFFFF] border border-[#E8DFD5] rounded-xl p-6 sm:p-7 shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeBooking}
              aria-label="Close booking dialog"
              className="absolute right-4 top-4 w-9 h-9 rounded-md text-[#5E5766] hover:bg-[#F6EDE2] hover:text-[#242029] cursor-pointer"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>

            {confirmedRef ? (
              <div className="py-6 text-center">
                <span className="w-12 h-12 rounded-full bg-[#E2F1EA] text-[#245746] inline-flex items-center justify-center mb-4">
                  <i className="fa-solid fa-check text-xl" aria-hidden="true" />
                </span>
                <p className="text-[12px] text-[#5E5766] tabular-nums mb-1">
                  Booking Ref {confirmedRef}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#242029] mb-2">
                  Appointment Requested
                </h3>
                <p className="text-sm text-[#5E5766] leading-[1.6] mb-6">
                  Thanks, {ownerName}! We will call or text{' '}
                  <span className="font-medium text-[#242029]">{phone}</span> to
                  confirm {petName}’s{' '}
                  <span className="font-medium text-[#242029]">
                    {bookingService.name}
                  </span>{' '}
                  slot{date ? ` around ${date}` : ''}.
                </p>
                <button
                  type="button"
                  onClick={closeBooking}
                  className="px-6 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBook} noValidate className="space-y-4">
                <div>
                  <p className="text-[12px] font-medium text-[#544075] mb-1">
                    {bookingService.priceLabel} · {bookingService.duration}
                  </p>
                  <h3
                    id="service-booking-title"
                    className="font-display text-2xl font-semibold text-[#242029]"
                  >
                    Book {bookingService.name}
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="srv-owner"
                    className="block text-[13px] font-medium text-[#242029] mb-1"
                  >
                    Your name
                  </label>
                  <input
                    id="srv-owner"
                    type="text"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Jordan Lee"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FDF8F2] border border-[#E8DFD5] rounded-md focus:bg-[#FFFFFF] focus:border-[#2E5E4E] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="srv-pet"
                      className="block text-[13px] font-medium text-[#242029] mb-1"
                    >
                      Pet’s name
                    </label>
                    <input
                      id="srv-pet"
                      type="text"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      placeholder="Biscuit"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDF8F2] border border-[#E8DFD5] rounded-md focus:bg-[#FFFFFF] focus:border-[#2E5E4E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="srv-date"
                      className="block text-[13px] font-medium text-[#242029] mb-1"
                    >
                      Preferred date
                    </label>
                    <input
                      id="srv-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDF8F2] border border-[#E8DFD5] rounded-md tabular-nums focus:bg-[#FFFFFF] focus:border-[#2E5E4E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="srv-phone"
                    className="block text-[13px] font-medium text-[#242029] mb-1"
                  >
                    Phone number
                  </label>
                  <input
                    id="srv-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(503) 555-0142"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FDF8F2] border border-[#E8DFD5] rounded-md focus:bg-[#FFFFFF] focus:border-[#2E5E4E] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[13px] text-[#B8432E] font-medium">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md transition-colors cursor-pointer"
                >
                  Confirm request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
