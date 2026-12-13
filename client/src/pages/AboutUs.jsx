import { Link } from "react-router-dom";
import Testimonials from "../components/Testimonials";
import owner from "../assets/owner.jpg";
import productionLineImg from "../assets/corrugated-production.jpg";
import { COMPANY, SERVICES } from "../data/kbpData";

const AboutUs = () => {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-kraft-grid border-b border-kraft-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex rounded-full bg-brand-green-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green">
            Since {COMPANY.established} &bull; {COMPANY.city}
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            About Us
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {COMPANY.tagline} &mdash; built on strong quality, honest rates, and
            long-term business trust.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section aria-labelledby="about-who-heading" className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2
              id="about-who-heading"
              className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Who We Are
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              Kashif Brothers Packages (KBP) is a trusted corrugated carton
              manufacturer based in Multan, Pakistan. Established in 2006, we
              have spent more than 20 years delivering durable, reliable and
              eco-friendly packaging solutions to businesses across many
              industries.
            </p>
            <p className="text-base leading-relaxed text-ink-muted">
              From fruit and vegetable growers and exporters to food businesses,
              retailers and industrial manufacturers, our customers rely on KBP
              to protect their products, reduce damage in transit and present
              their brand professionally.
            </p>
            <p className="rounded-xl border-l-4 border-brand-green bg-kraft-100 p-4 text-base font-medium leading-relaxed text-ink">
              Our commitment is simple: strong quality, honest rates and on-time
              delivery, with every carton made to your size, strength and
              printing requirements.
            </p>

            {/* Our Experience */}
            <div className="grid grid-cols-2 gap-4 pt-2 sm:max-w-md">
              <div className="rounded-2xl border border-kraft-200 bg-white p-5 shadow-xs">
                <h3 className="text-3xl font-extrabold text-brand-green">2006</h3>
                <p className="mt-1 text-sm font-medium text-ink-muted">
                  Established
                </p>
              </div>
              <div className="rounded-2xl border border-kraft-200 bg-white p-5 shadow-xs">
                <h3 className="text-3xl font-extrabold text-brand-red">20+</h3>
                <p className="mt-1 text-sm font-medium text-ink-muted">
                  Years of Experience
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-kraft-200 bg-white shadow-md">
              <img
                src={productionLineImg}
                alt="Corrugated carton production line with kraft paper rolls"
                width="1152"
                height="864"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section
        aria-labelledby="expertise-heading"
        className="border-y border-kraft-200 bg-kraft-100/70 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2
              id="expertise-heading"
              className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Our Expertise
            </h2>
            <p className="mt-2 text-base text-ink-muted">
              Complete corrugated manufacturing capabilities tailored to local and
              export standards.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-kraft-200 bg-white p-5 shadow-xs"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-green text-white">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-sm font-bold text-ink sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership / The KBP Family */}
      <section aria-labelledby="family-heading" className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-kraft-200 bg-white shadow-sm">
            <div className="grid grid-cols-1 items-center md:grid-cols-12">
              <div className="bg-kraft-100 md:col-span-5">
                <img
                  src={owner}
                  alt="Syed Kashif Hameed, Owner and Managing Director of Kashif Brothers Packages"
                  width="700"
                  height="933"
                  loading="lazy"
                  className="aspect-[4/4.6] w-full object-cover object-top"
                />
              </div>
              <div className="p-6 sm:p-10 md:col-span-7">
                <span className="inline-flex rounded-full bg-brand-green-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green">
                  Leadership
                </span>
                <h2
                  id="family-heading"
                  className="mt-3 text-3xl font-bold tracking-tight text-ink"
                >
                  The KBP Family
                </h2>
                <h3 className="mt-4 text-xl font-bold text-brand-green">
                  Syed Kashif Hameed
                </h3>
                <p className="text-sm font-semibold uppercase tracking-wider text-kraft-700">
                  Owner &amp; Managing Director
                </p>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  Under the leadership of Syed Kashif Hameed, KBP has grown on
                  the foundation of quality work and long-term trust with its
                  customers.
                </p>
                <div className="mt-6">
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center justify-center rounded-xl bg-brand-red px-5 py-3 text-sm font-bold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
                  >
                    Discuss Your Packaging Order
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
    </div>
  );
};

export default AboutUs;
