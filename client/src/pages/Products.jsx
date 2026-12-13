import { Link } from "react-router-dom";
import { PRODUCTS, SERVICES } from "../data/kbpData";

const Products = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-kraft-grid border-b border-kraft-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex rounded-full bg-brand-green-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green">
            Sustainable Corrugated Packaging
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Our Products
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Custom corrugated boxes in 3, 5 &amp; 7 ply board strength, built
            to protect your goods from factory floor to final delivery.
          </p>
        </div>
      </section>

      {/* What We Offer */}
      <section
        aria-labelledby="services-heading"
        className="border-b border-kraft-200 bg-white py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2
            id="services-heading"
            className="text-xl font-bold tracking-tight text-ink sm:text-2xl"
          >
            What We Offer
          </h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {SERVICES.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-kraft-200 bg-kraft-100 px-4 py-2 text-sm font-semibold text-ink"
              >
                <span className="h-2 w-2 rounded-full bg-brand-green" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our Box Range */}
      <section aria-labelledby="box-range-heading" className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="box-range-heading"
                className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Our Box Range
              </h2>
              <p className="mt-2 text-base text-ink-muted">
                Select any box type below to pre-fill your quote inquiry.
              </p>
            </div>
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center rounded-xl bg-brand-green px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
            >
              Request Custom Size
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((item) => (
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
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-kraft-700">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold text-ink">{item.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                  <Link
                    to={`/contact-us?product=${encodeURIComponent(item.name)}`}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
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
    </div>
  );
};

export default Products;
