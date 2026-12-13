import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { COMPANY, PRODUCTS } from "../data/kbpData";

const rawApiBase = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");
const API_BASE_URL = rawApiBase || (import.meta.env.DEV ? "http://localhost:3000" : "");
const INQUIRY_ENDPOINT = `${API_BASE_URL}/api/inquiry/create-inquiry`;

const productOptions = PRODUCTS.map((item) => item.name);

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  product: null,
  quantity: "",
  message: "",
};

const ContactUs = () => {
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get("product") || "";
  const validParamProduct = productOptions.includes(productParam)
    ? productParam
    : "";

  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const selectedProduct =
    formData.product !== null ? formData.product : validParamProduct;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch(INQUIRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          product: selectedProduct,
          quantity: formData.quantity ? Number(formData.quantity) : undefined,
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await response.json()
        : { message: await response.text() };

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong. Please try again.");
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your inquiry has been sent. We will contact you soon.",
      });
      setFormData({ ...emptyForm, product: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message === "Failed to fetch"
            ? "Unable to reach the server right now. Please try again or call us directly."
            : error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    "mt-1.5 w-full rounded-xl border border-kraft-300 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 shadow-2xs transition-colors focus:border-brand-green focus:outline-2 focus:outline-offset-0 focus:outline-brand-green/30";

  return (
    <div>
      {/* Page Header */}
      <section className="bg-kraft-grid border-b border-kraft-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex rounded-full bg-brand-green-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green">
            Direct Factory Quotation
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Share your carton type, quantity, and dimensions for a quick factory
            quotation, or reach us directly by phone or WhatsApp.
          </p>
        </div>
      </section>

      {/* Main Content Grid: Form + Contact Info */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
          {/* Quote Form */}
          <div className="rounded-3xl border border-kraft-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-ink">
              Get a Quote
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Fields marked with <span className="text-brand-red">*</span> are
              required.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-semibold text-ink"
                  >
                    Your Name <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    placeholder="e.g. Muhammad Ali"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={100}
                    required
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-sm font-semibold text-ink"
                  >
                    Email Address <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength={254}
                    required
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-sm font-semibold text-ink"
                  >
                    Phone Number <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="inquiry-phone"
                    name="phone"
                    type="tel"
                    placeholder="e.g. 0300-1234567"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={30}
                    required
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-product"
                    className="block text-sm font-semibold text-ink"
                  >
                    Product Type <span className="text-brand-red">*</span>
                  </label>
                  <select
                    id="inquiry-product"
                    name="product"
                    value={selectedProduct}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                  >
                    <option value="">Select Product</option>
                    {productOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-quantity"
                  className="block text-sm font-semibold text-ink"
                >
                  Required Quantity{" "}
                  <span className="font-normal text-ink-muted">(Optional)</span>
                </label>
                <input
                  id="inquiry-quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="e.g. 1000"
                  value={formData.quantity}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-sm font-semibold text-ink"
                >
                  Message or Order Details{" "}
                  <span className="font-normal text-ink-muted">(Optional)</span>
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows="4"
                  placeholder="Box dimensions, ply strength (3/5/7 ply), printing details..."
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={2000}
                  className={inputClasses}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-bold text-white shadow-xs transition-all hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
              >
                {loading && (
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                )}
                {loading ? "Sending..." : "Send Inquiry"}
              </button>
            </form>

            {status && (
              <div
                role={status.type === "error" ? "alert" : "status"}
                aria-live="polite"
                className={`mt-5 rounded-xl border px-4 py-3 text-sm font-medium ${
                  status.type === "success"
                    ? "border-brand-green/30 bg-brand-green-light text-brand-green-dark"
                    : "border-brand-red/30 bg-red-50 text-brand-red-dark"
                }`}
              >
                {status.message}
              </div>
            )}
          </div>

          {/* Contact Details Sidebar */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-kraft-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-2xl font-bold tracking-tight text-ink">
                Contact Details
              </h2>
              <p className="mt-1 text-sm font-semibold text-brand-green">
                {COMPANY.name}
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="rounded-xl bg-kraft-50 p-3.5">
                  <dt className="text-xs font-bold uppercase tracking-wider text-kraft-700">
                    Mobile
                  </dt>
                  <dd className="mt-1 font-semibold text-ink">
                    <a
                      href={COMPANY.mobileHref}
                      className="transition-colors hover:text-brand-green"
                    >
                      {COMPANY.mobileDisplay}
                    </a>
                  </dd>
                </div>

                <div className="rounded-xl bg-kraft-50 p-3.5">
                  <dt className="text-xs font-bold uppercase tracking-wider text-kraft-700">
                    Factory Phone
                  </dt>
                  <dd className="mt-1 font-semibold text-ink">
                    <a
                      href={COMPANY.phoneHref}
                      className="transition-colors hover:text-brand-green"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div className="rounded-xl bg-kraft-50 p-3.5">
                  <dt className="text-xs font-bold uppercase tracking-wider text-kraft-700">
                    Email
                  </dt>
                  <dd className="mt-1 font-semibold text-ink">
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="break-all transition-colors hover:text-brand-green"
                    >
                      {COMPANY.email}
                    </a>
                  </dd>
                </div>

                <div className="rounded-xl bg-kraft-50 p-3.5">
                  <dt className="text-xs font-bold uppercase tracking-wider text-kraft-700">
                    Factory Address
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">
                    {COMPANY.address}
                  </dd>
                </div>
              </dl>

              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16a34a] px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#15803d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Location Map Section */}
      <section
        aria-labelledby="location-heading"
        className="border-t border-kraft-200 bg-kraft-100/70 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2
                id="location-heading"
                className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                Our Location
              </h2>
              <p className="mt-1 text-sm text-ink-muted">{COMPANY.address}</p>
            </div>
            <a
              href={COMPANY.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
            >
              Open in Google Maps / Get Directions
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 3h7v7m0-7L10 14M5 5h6M5 5v14h14v-6"
                />
              </svg>
            </a>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-kraft-200 bg-white shadow-sm">
            <iframe
              title="Kashif Brothers Packages location"
              src={COMPANY.mapEmbedUrl}
              width="100%"
              height="380"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
