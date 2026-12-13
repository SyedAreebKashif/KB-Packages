import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Products from "./pages/Products";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

const pageTitles = {
  "/": "Kashif Brothers Packages (KBP) | Corrugated Carton Manufacturer in Multan",
  "/about-us": "About Us | Kashif Brothers Packages (KBP)",
  "/products": "Our Products | Kashif Brothers Packages (KBP)",
  "/contact-us": "Contact Us & Get a Quote | Kashif Brothers Packages (KBP)",
};

const ScrollAndTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = pageTitles[pathname] || pageTitles["/"];
  }, [pathname]);

  return null;
};

const NotFound = () => (
  <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
    <h1 className="text-4xl font-extrabold text-ink">Page Not Found</h1>
    <p className="mt-3 text-base text-ink-muted">
      The page you are looking for does not exist or has been moved.
    </p>
    <Link
      to="/"
      className="mt-6 inline-flex items-center justify-center rounded-xl bg-brand-green px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-green-dark"
    >
      Back to Home
    </Link>
  </section>
);

const App = () => {
  return (
    <div className="flex min-h-screen flex-col bg-kraft-50 text-ink">
      <ScrollAndTitle />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/products" element={<Products />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
