import fruitBoxImg from "../assets/products/fruit-box.svg";
import vegetableBoxImg from "../assets/products/vegetable-box.svg";
import pizzaBoxImg from "../assets/products/pizza-box.svg";
import cosmeticsBoxImg from "../assets/products/cosmetics-box.svg";
import deliveryBoxImg from "../assets/products/delivery-box.svg";
import plyCartonsImg from "../assets/products/ply-cartons.svg";
import customPackagingImg from "../assets/products/custom-packaging.svg";

export const COMPANY = {
  name: "Kashif Brothers Packages",
  shortName: "KBP",
  tagline: "Manufacturers of Quality Cartons",
  established: "2006",
  city: "Multan, Pakistan",
  mobileDisplay: "0300-8630640",
  mobileHref: "tel:03008630640",
  phoneDisplay: "061-6354747",
  phoneHref: "tel:0616354747",
  email: "ustadkashifhameed@gmail.com",
  address:
    "Near Wahid Floor Mills, Bahawalpur Bypass Chowk, Muzaffargarh Road, Multan",
  whatsappNumber: "923008630640",
  whatsappMessage: "Assalam o Alaikum, I want to know about your cartons.",
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(
    "Kashif Brothers Packages Multan",
  )}&output=embed`,
  mapDirectionsUrl: "https://maps.app.goo.gl/ivFLKAeWdB7nVK4HA?g_st=awb",
};

export const PRODUCTS = [
  {
    id: 1,
    name: "Fruit Boxes",
    category: "Agricultural & Export",
    description:
      "Strong, ventilated cartons for fruit, built for export and local markets.",
    image: fruitBoxImg,
    alt: "Ventilated corrugated fruit carton box illustration",
  },
  {
    id: 2,
    name: "Vegetable Boxes",
    category: "Agricultural & Export",
    description:
      "Durable cartons that keep vegetables protected during transport.",
    image: vegetableBoxImg,
    alt: "Heavy-duty corrugated vegetable shipping carton illustration",
  },
  {
    id: 3,
    name: "Pizza Boxes",
    category: "Food & Bakery",
    description:
      "Food-safe, sturdy and printed boxes for restaurants and bakeries.",
    image: pizzaBoxImg,
    alt: "Stacked printed corrugated pizza boxes illustration",
  },
  {
    id: 4,
    name: "Cosmetics Boxes",
    category: "Retail & FMCG",
    description:
      "Neat, well-printed boxes that present your brand professionally.",
    image: cosmeticsBoxImg,
    alt: "Printed retail cosmetics carton boxes illustration",
  },
  {
    id: 5,
    name: "Delivery Boxes",
    category: "E-Commerce & Shipping",
    description: "Heavy-duty boxes for online orders and safe shipping.",
    image: deliveryBoxImg,
    alt: "Sealed corrugated e-commerce delivery box illustration",
  },
  {
    id: 6,
    name: "3, 5 & 7 Ply Corrugated Cartons",
    category: "Industrial Strength",
    description:
      "Choose the strength you need, from light to heavy-duty loads.",
    image: plyCartonsImg,
    alt: "Cross-section diagram of 3 ply, 5 ply, and 7 ply corrugated board",
  },
  {
    id: 7,
    name: "Custom Packaging",
    category: "Tailored Solutions",
    description:
      "Die-cut and printed boxes made to your exact size and design.",
    image: customPackagingImg,
    alt: "Die-cut custom structural corrugated packaging blueprint illustration",
  },
];

export const SERVICES = [
  "3 Ply / 5 Ply / 7 Ply Cartons",
  "Export-Grade Fruit & Vegetable Cartons",
  "Heavy-Duty Industrial Packaging",
  "Printed Retail & FMCG Cartons",
  "Die-Cut & Custom Structural Boxes",
];

export const STATS = [
  { value: "2006", label: "Established" },
  { value: "20+", label: "Years of Experience" },
  { value: "3, 5 & 7", label: "Ply Corrugated Cartons" },
];

export const INDUSTRIES = [
  "Fruit & vegetable growers and exporters",
  "Restaurants, bakeries and food businesses",
  "Cosmetics and retail brands",
  "Online sellers and delivery businesses",
  "Industrial manufacturers",
];
