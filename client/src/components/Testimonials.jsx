import { INDUSTRIES } from "../data/kbpData";

const sectorIcons = [
  // Fruit & vegetable
  "M12 3c2.5 0 4.5 2 4.5 4.5 0 1.2-.5 2.3-1.3 3.1C17.4 11.4 19 13.5 19 16c0 3.3-2.7 5-7 5s-7-1.7-7-5c0-2.5 1.6-4.6 3.8-5.4C8 9.8 7.5 8.7 7.5 7.5 7.5 5 9.5 3 12 3z",
  // Restaurants & food
  "M4 11h16M6 11v7a2 2 0 002 2h8a2 2 0 002-2v-7M8 11V7a4 4 0 018 0v4",
  // Cosmetics & retail
  "M9 3h6l1 4H8l1-4zM7 7h10l1 13a1 1 0 01-1 1H7a1 1 0 01-1-1L7 7z",
  // Online sellers & delivery
  "M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10",
  // Industrial manufacturers
  "M3 21h18M4 21V9l6 4V9l6 4V5h4v16",
];

const Testimonials = () => {
  return (
    <section
      aria-labelledby="clients-heading"
      className="border-y border-kraft-200 bg-kraft-100 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-brand-green-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green">
            Industries We Serve
          </span>
          <h2
            id="clients-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Our Happy Clients
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            We are proud to serve businesses across many industries, and we build
            long-term relationships through quality and trust:
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INDUSTRIES.map((item, idx) => (
            <li
              key={item}
              className="flex flex-col items-start gap-3 rounded-2xl border border-kraft-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-green/40 hover:shadow-md"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-light text-brand-green">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={sectorIcons[idx % sectorIcons.length]} />
                </svg>
              </span>
              <span className="text-sm font-semibold leading-snug text-ink">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
