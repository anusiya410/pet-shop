import { FormEvent, useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="rounded-2xl border border-[#EFD2C1] bg-gradient-to-r from-[#FCE8DC] via-[#FDF8F2] to-[#EDE7F6] p-8 sm:p-12 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#8C472D] mb-2">
              Newsletter
            </p>
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.15] font-semibold text-[#242029] [text-wrap:balance] mb-3">
              Get care tips and 10% off your first basket
            </h2>
            <p className="text-sm sm:text-[15px] leading-[1.6] text-[#5E5766] max-w-[46ch]">
              Join our calm monthly note for seasonal nutrition guides, new toy
              arrivals, and early access to grooming slots.
            </p>
          </div>

          <div className="lg:col-span-6 lg:flex lg:justify-end">
            {status === 'success' ? (
              <div
                role="status"
                className="w-full max-w-md bg-[#FFFFFF] border border-[#C5DFD3] rounded-xl p-5 flex items-center gap-3.5"
              >
                <span className="w-10 h-10 rounded-full bg-[#E2F1EA] text-[#245746] inline-flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-check" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#242029]">
                    Thank you for subscribing!
                  </p>
                  <p className="text-[13px] text-[#5E5766]">
                    Check your inbox for your welcome guide and 10% code.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full max-w-md space-y-2"
              >
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    className="flex-1 min-w-0 px-4 py-3 min-h-[46px] text-sm bg-[#FFFFFF] border border-[#E8DFD5] rounded-md text-[#242029] placeholder:text-[#867E8F] focus:border-[#2E5E4E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 min-h-[46px] text-sm font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {status === 'error' ? (
                  <p role="alert" className="text-[13px] text-[#B8432E] font-medium">
                    Please enter a valid email address (for example, name@domain.com).
                  </p>
                ) : (
                  <p className="text-[12px] text-[#5E5766]">
                    No spam ever. Unsubscribe with one click anytime.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
