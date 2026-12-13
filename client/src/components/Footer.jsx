import { Link } from "react-router-dom";
import logo from "../assets/kbp-logo-full.png";
import { COMPANY } from "../data/kbpData";

const Footer = () => {
  return (
    <footer className="border-t-4 border-brand-red bg-brand-green-dark text-kraft-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="inline-block rounded-xl bg-white p-2.5 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <img
                src={logo}
                alt="Kashif Brothers Packages logo"
                width="899"
                height="236"
                loading="lazy"
                className="h-10 w-auto"
              />
            </Link>
            <h3 className="mt-4 text-lg font-bold text-white">{COMPANY.name}</h3>
            <p className="mt-1 text-sm text-kraft-200">{COMPANY.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-kraft-200/90">
              Trusted corrugated carton manufacturer based in {COMPANY.city}, serving businesses since {COMPANY.established}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-kraft-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about-us"
                  className="text-kraft-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-kraft-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="text-kraft-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Carton Capabilities */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Packaging Range
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-kraft-200">
              <li>
                <Link
                  to="/contact-us?product=Fruit%20Boxes"
                  className="transition-colors hover:text-white"
                >
                  Fruit &amp; Vegetable Boxes
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us?product=Pizza%20Boxes"
                  className="transition-colors hover:text-white"
                >
                  Pizza &amp; Bakery Boxes
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us?product=Cosmetics%20Boxes"
                  className="transition-colors hover:text-white"
                >
                  Cosmetics &amp; Retail Cartons
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us?product=3%2C%205%20%26%207%20Ply%20Corrugated%20Cartons"
                  className="transition-colors hover:text-white"
                >
                  3, 5 &amp; 7 Ply Corrugated Cartons
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-kraft-200">
              <li>
                <span className="font-semibold text-white">Mobile: </span>
                <a
                  href={COMPANY.mobileHref}
                  className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  {COMPANY.mobileDisplay}
                </a>
              </li>
              <li>
                <span className="font-semibold text-white">Phone: </span>
                <a
                  href={COMPANY.phoneHref}
                  className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="font-semibold text-white">Email: </span>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="break-all transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="leading-relaxed">
                <span className="font-semibold text-white">Address: </span>
                {COMPANY.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-kraft-200/85 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <a
            href={COMPANY.mapDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-kraft-100 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
          >
            View Factory on Google Maps
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
