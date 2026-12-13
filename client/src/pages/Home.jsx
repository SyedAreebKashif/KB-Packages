import { Link } from "react-router-dom";
import Testimonials from "../components/Testimonials";
import productionLineImg from "../assets/corrugated-production.jpg";
import heroCartonsBg from "../assets/hero-cartons-bg.jpg";
import { COMPANY, PRODUCTS, STATS } from "../data/kbpData";

const featuredProducts = PRODUCTS.slice(0, 4);

const reasons = [
  {
    title: "Quality You Can Trust",
    text: "Strong corrugated cartons, checked at every stage of production.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "On-Time Delivery",
    text: "We respect your deadlines on every order.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Custom Sizes & Printing",
    text: "Die-cut, printed and made to your exact measurements.",
    icon: "M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4M9 9h6v6H9z",
  },
  {
    title: "Fair Rates",
    text: "Direct from the factory, with honest pricing.",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V7m0 10v-1m9-4a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-kraft-200 bg-kraft-50">
        <img
          src={heroCartonsBg}
          alt=""
          width="1280"
          height="720"
          aria-hidden="true"
          className="hero-bg-drift pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-kraft-50/95 via-kraft-50/88 to-kraft-100/80"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:py-20">
          <div className="reveal-up lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-green-light px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-green">
              <span className="h-2 w-2 rounded-full bg-brand-red" aria-hidden="true" />
              Multan, Pakistan &bull; Established {COMPANY.established}
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Sustainable Corrugated{" "}
              <span className="text-brand-green">Packaging</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Manufacturers of Quality Cartons in Multan. Strong, reliable and
              affordable cartons, trusted by businesses for over 20 years.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-red-dark hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
              >
                Get a Quote
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-xl border border-brand-green/30 bg-white px-6 py-3.5 text-sm font-bold text-brand-green shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-green hover:bg-brand-green-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
              >
                View Products
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-kraft-200 pt-6 text-sm text-ink-muted">
              <span className="font-medium text-ink">
                3, 5 &amp; 7 Ply Corrugated Cartons
              </span>
              <span className="hidden text-kraft-300 sm:inline" aria-hidden="true">
                |
              </span>
              <span>Custom Sizes &amp; Printing</span>
              <span className="hidden text-kraft-300 sm:inline" aria-hidden="true">
                |
              </span>
              <a
                href={COMPANY.mobileHref}
                className="font-semibold text-brand-green hover:underline"
              >
                Call {COMPANY.mobileDisplay}
              </a>
            </div>
          </div>

          <div className="reveal-up lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                className="absolute -inset-3 -z-10 rounded-3xl bg-kraft-200/70"
                aria-hidden="true"
              />
              <div className="overflow-hidden rounded-2xl border border-kraft-300 bg-white shadow-lg">
                <img
                  src={productionLineImg}
                  alt="Corrugated carton manufacturing production line with kraft paper rolls"
                  width="1152"
                  height="864"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex items-center justify-between gap-4 border-t border-kraft-200 bg-white px-5 py-3.5">
                  <div>
                    <p className="text-sm font-bold text-ink">KBP Production Facility</p>
                    <p className="text-xs text-ink-muted">
                      Bahawalpur Bypass Chowk, Multan
                    </p>
                  </div>
                  <span className="rounded-lg bg-brand-green-light px-2.5 py-1 text-xs font-bold text-brand-green">
                    Since 2006
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section aria-label="Company highlights" className="bg-brand-green text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/15 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-4 py-7 text-center sm:py-8">
              <p className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-kraft-100/90">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section aria-labelledby="who-we-are-heading" className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-kraft-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex rounded-full bg-kraft-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-kraft-700">
                Who We Are
              </span>
              <h2
                id="who-we-are-heading"
                className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Two Decades of Dependable Carton Manufacturing
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Kashif Brothers Packages (KBP) is a trusted corrugated carton
                manufacturer based in Multan, Pakistan. Established in 2006, we
                supply durable, reliable and eco-friendly packaging to fruit and
                vegetable growers, food businesses, retailers and industrial
                manufacturers.
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-green bg-brand-green px-6 py-3.5 text-sm font-bold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
              >
                Read More About Us
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section
        aria-labelledby="featured-products-heading"
        className="border-t border-kraft-200 bg-kraft-100/70 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex rounded-full bg-brand-green-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green">
                Packaging Solutions
              </span>
              <h2
                id="featured-products-heading"
                className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Our Products
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green transition-colors hover:text-brand-green-dark focus-visible:outline-2 focus-visible:outline-brand-green"
            >
              See All Products
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
              </svg>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-kraft-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-brand-green/40 hover:shadow-md"
              >
                <div className="overflow-hidden border-b border-kraft-200 bg-kraft-100">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width="400"
                    height="280"
                    loading="lazy"
                    className="aspect-[10/7] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-kraft-700">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-ink">{item.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                  <Link
                    to={`/contact-us?product=${encodeURIComponent(item.name)}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-red transition-colors hover:text-brand-red-dark focus-visible:outline-2 focus-visible:outline-brand-red"
                  >
                    Get a Quote
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose KBP */}
      <section aria-labelledby="why-kbp-heading" className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-kraft-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-kraft-700">
              Factory Standards
            </span>
            <h2
              id="why-kbp-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Why Choose KBP?
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-kraft-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green-light text-brand-green">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={item.icon} />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Bottom Call To Action */}
      <section aria-labelledby="cta-heading" className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-brand-green-dark px-6 py-12 text-center text-white shadow-lg sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand-green/60 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2
                id="cta-heading"
                className="text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                Need Cartons for Your Business?
              </h2>
              <p className="mt-3 text-base text-kraft-100/90 sm:text-lg">
                Send us your requirement and get a quotation.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center rounded-xl bg-brand-red px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Request a Quote
                </Link>
                <a
                  href={COMPANY.mobileHref}
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Call {COMPANY.mobileDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
