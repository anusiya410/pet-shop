export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#242029] text-[#EAE4EE] border-t border-[#393342]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 mb-4"
            >
              <span className="w-9 h-9 rounded-lg bg-[#FCE8DC] inline-flex items-center justify-center text-[#8C472D]">
                <i className="fa-solid fa-paw text-base" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl font-semibold text-[#FFFFFF] tracking-tight">
                Pawfect
              </span>
            </a>
            <p className="text-sm leading-[1.65] text-[#C8C0D0] max-w-[34ch] mb-5">
              Wholesome nutrition, thoughtful toys, and gentle care services for
              dogs and cats—all under one roof.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                aria-label="Pawfect on Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#FCE8DC] text-[#FFFFFF] hover:text-[#242029] inline-flex items-center justify-center transition-colors"
              >
                <i className="fa-brands fa-instagram text-sm" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Pawfect on Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#EDE7F6] text-[#FFFFFF] hover:text-[#242029] inline-flex items-center justify-center transition-colors"
              >
                <i className="fa-brands fa-facebook-f text-sm" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Pawfect on X"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E2F1EA] text-[#FFFFFF] hover:text-[#242029] inline-flex items-center justify-center transition-colors"
              >
                <i className="fa-brands fa-x-twitter text-sm" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Pawfect on YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#FCE8DC] text-[#FFFFFF] hover:text-[#242029] inline-flex items-center justify-center transition-colors"
              >
                <i className="fa-brands fa-youtube text-sm" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#FFFFFF] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C8C0D0]">
              <li>
                <a href="#home" className="hover:text-[#FFFFFF] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FFFFFF] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#shop" className="hover:text-[#FFFFFF] transition-colors">
                  Shop Products
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FFFFFF] transition-colors">
                  Pet Services
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-5">
            <h3 className="text-sm font-semibold text-[#FFFFFF] mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-[#C8C0D0]">
              <li className="flex items-start gap-3">
                <i
                  className="fa-solid fa-location-dot text-[#C5DFD3] mt-1 w-4 text-center"
                  aria-hidden="true"
                />
                <span>245 Blossom Lane, Suite 4, Portland, OR 97209</span>
              </li>
              <li className="flex items-center gap-3">
                <i
                  className="fa-solid fa-phone text-[#EFD2C1] w-4 text-center"
                  aria-hidden="true"
                />
                <a
                  href="tel:+15035550188"
                  className="hover:text-[#FFFFFF] tabular-nums transition-colors"
                >
                  (503) 555-0188
                </a>
              </li>
              <li className="flex items-center gap-3">
                <i
                  className="fa-solid fa-envelope text-[#D9CFE8] w-4 text-center"
                  aria-hidden="true"
                />
                <a
                  href="mailto:care@pawfectshop.com"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  care@pawfectshop.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <i
                  className="fa-solid fa-clock text-[#C5DFD3] w-4 text-center"
                  aria-hidden="true"
                />
                <span className="tabular-nums">Mon–Sun: 9:00 AM – 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-[#AEA5B8]">
          <p>© 2026 Pawfect – Pet Care &amp; Shop. All rights reserved.</p>
          <p>Made for happy dogs, curious cats, and caring humans.</p>
        </div>
      </div>
    </footer>
  );
}
