import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/kbp-logo-full.png";
import { COMPANY } from "../data/kbpData";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/about-us", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/contact-us", label: "Contact Us" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green ${
      isActive
        ? "bg-brand-green-light text-brand-green"
        : "text-ink hover:bg-kraft-100 hover:text-brand-green"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-kraft-200 bg-white/95 backdrop-blur-md shadow-xs">
      {/* Top contact strip for quick factory reachability on tablet/desktop */}
      <div className="hidden border-b border-kraft-200/80 bg-brand-green-dark text-kraft-100 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <p className="font-medium tracking-wide">
            {COMPANY.tagline} &bull; {COMPANY.city} (Est. {COMPANY.established})
          </p>
          <div className="flex items-center gap-5">
            <a
              href={COMPANY.mobileHref}
              className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              Mobile: {COMPANY.mobileDisplay}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
          aria-label={`${COMPANY.name} Home`}
        >
          <img
            src={logo}
            alt="Kashif Brothers Packages (KBP) logo"
            width="899"
            height="236"
            className="h-10 w-auto sm:h-12"
          />
          <span className="sr-only">{COMPANY.name}</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact-us"
            className="ml-3 inline-flex items-center justify-center rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-kraft-200 bg-kraft-50 p-2.5 text-ink transition-colors hover:bg-kraft-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green md:hidden"
        >
          {menuOpen ? (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-kraft-200 bg-white transition-all duration-200 md:hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-4 py-3">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact-us"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
