// ============================================================
//  AL-ABBASI MOTORS — Services Data
//  Sirf is file mein changes karo services add/edit/remove karne ke liye
//  Website automatically update ho jayegi
// ============================================================

const WORKSHOP_INFO = {
  name: "Al-Abbasi Motors",
  tagline: "Precision Engineering. Trusted Care.",
  owner: "Proprietor: MOHD SHAKIR",
  phone: "+91 9694348496",       // <-- Apna number yahan daalo
  whatsapp: "919694348496",        // <-- WhatsApp number (country code ke saath, no spaces)
  email: "themsk219@gmail.com",                        // optional
  address: {
    line1: "Khaitaan Hospital ke peechhe Road No. 2 Kabadi market",       // <-- Apna address daalo
    line2: "Jhunjhunu, Rajasthan – 333001",
    googleMapsUrl: "https://maps.app.goo.gl/ZbPvqhw8in22TJcb9" // <-- Exact maps link daalo
  },
  hours: {
    weekdays: "Mon – Sat: 9:00 AM – 8:00 PM",
    sunday: "Sun: 10:00 AM – 2:00 PM"
  }
};

const SERVICES = [
  {
    id: 1,
    icon: "fa-oil-can",
    title: "Oil & Fluid Service",
    description: "Engine oil change, filter replacement, coolant, brake fluid, and transmission fluid check — complete fluid health for your vehicle.",
    badge: "Most Popular"
  },
  {
    id: 2,
    icon: "fa-car-battery",
    title: "Battery Service",
    description: "Battery testing, replacement, and terminal cleaning. We carry trusted brands with warranty.",
    badge: ""
  },
  {
    id: 3,
    icon: "fa-fan",
    title: "AC Service & Repair",
    description: "Full AC diagnosis, gas refilling, compressor repair, and filter cleaning for cabin comfort.",
    badge: ""
  },
  {
    id: 4,
    icon: "fa-circle-dot",
    title: "Tyre & Wheel",
    description: "Tyre rotation, balancing, alignment, puncture repair, and new tyre fitting.",
    badge: ""
  },
  {
    id: 5,
    icon: "fa-brake",
    title: "Brake Service",
    description: "Brake pad replacement, disc resurfacing, brake drum service, and hydraulic system inspection.",
    badge: ""
  },
  {
    id: 6,
    icon: "fa-screwdriver-wrench",
    title: "General Repair",
    description: "Engine tuning, suspension repair, clutch service, electrical diagnostics, and full vehicle health check.",
    badge: ""
  },
  {
    id: 7,
    icon: "fa-spray-can-sparkles",
    title: "Detailing & Wash",
    description: "Interior vacuum, exterior wash, dashboard polish, and seat cleaning for a showroom finish.",
    badge: ""
  },
  {
    id: 8,
    icon: "fa-gauge-high",
    title: "Performance Tuning",
    description: "Engine calibration, air filter upgrades, and fuel system cleaning for better mileage and power.",
    badge: "New"
  }
];
