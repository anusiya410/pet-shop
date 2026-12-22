import { FormEvent, useEffect, useRef, useState } from 'react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenCart: () => void;
  onOpenLogin: () => void;
  loggedInUser: string | null;
  onLogout: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#shop', label: 'Shop' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenLogin,
  loggedInUser,
  onLogout,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const shopSection = document.getElementById('shop');
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDF8F2]/95 backdrop-blur-md border-b border-[#E8DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5E4E] rounded-md"
        >
          <span className="w-9 h-9 rounded-lg bg-[#FCE8DC] border border-[#EFD2C1] inline-flex items-center justify-center text-[#8C472D]">
            <i className="fa-solid fa-paw text-base" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-[#242029]">
            Pawfect
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5766]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#242029] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle product search"
            aria-expanded={searchOpen}
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#242029] hover:bg-[#EDE7F6] transition-colors cursor-pointer shrink-0"
          >
            <i
              className={searchOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-magnifying-glass'}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart with ${cartCount} items and ${wishlistCount} saved items`}
            className="relative w-10 h-10 inline-flex items-center justify-center rounded-md text-[#242029] hover:bg-[#E2F1EA] transition-colors cursor-pointer shrink-0"
          >
            <i className="fa-solid fa-bag-shopping text-[15px]" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2E5E4E] text-[#FFFFFF] text-[11px] font-semibold tabular-nums inline-flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {loggedInUser ? (
            <button
              type="button"
              onClick={onLogout}
              title="Sign out"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 min-h-[38px] text-xs font-semibold text-[#245746] bg-[#E2F1EA] hover:bg-[#CFE6DA] border border-[#C5DFD3] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <i className="fa-solid fa-user-check" aria-hidden="true" />
              <span className="max-w-[96px] truncate">{loggedInUser}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[38px] text-sm font-medium text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Login</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close mobile menu' : 'Open mobile menu'}
            aria-expanded={menuOpen}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-md text-[#242029] hover:bg-[#FCE8DC] transition-colors cursor-pointer shrink-0"
          >
            <i
              className={menuOpen ? 'fa-solid fa-xmark text-lg' : 'fa-solid fa-bars text-lg'}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-[#E8DFD5] bg-[#FFFFFF]">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3"
          >
            <i
              className="fa-solid fa-magnifying-glass text-[#5E5766] text-sm"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search dog food, cat pate, toys, grooming kits..."
              aria-label="Search products by name"
              className="flex-1 min-w-0 bg-transparent text-sm text-[#242029] placeholder:text-[#867E8F] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-xs font-medium text-[#5E5766] hover:text-[#242029] px-2 py-1 cursor-pointer whitespace-nowrap"
              >
                Clear
              </button>
            )}
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-semibold text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Find items
            </button>
          </form>
        </div>
      )}

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E8DFD5] bg-[#FDF8F2] px-4 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 px-3 text-base font-medium text-[#242029] hover:bg-[#FCE8DC]/70 rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-[#E8DFD5]">
            {loggedInUser ? (
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  setMenuOpen(false);
                }}
                className="w-full py-2.5 px-4 text-sm font-medium text-[#245746] bg-[#E2F1EA] rounded-md cursor-pointer"
              >
                Signed in as {loggedInUser} · Log out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onOpenLogin();
                  setMenuOpen(false);
                }}
                className="w-full py-2.5 px-4 text-sm font-medium text-[#FFFFFF] bg-[#2E5E4E] hover:bg-[#23493C] rounded-md cursor-pointer"
              >
                Login
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
