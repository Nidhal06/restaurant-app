/* ───────────────────────────────────────────
   App-wide constants
   ─────────────────────────────────────────── */

export const RESTAURANT_NAME =
  process.env.NEXT_PUBLIC_RESTAURANT_NAME || "La Maison";

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "1234567890";

export const RESTAURANT_PHONE =
  process.env.NEXT_PUBLIC_RESTAURANT_PHONE || "1234567890";

export const GOOGLE_MAPS_EMBED_URL =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "";

export const ADMIN_EMAIL =
  process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@restaurant.com";

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservation", href: "#reservation" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
] as const;

export const BUSINESS_HOURS = [
  { day: "Monday", hours: "11:00 AM – 10:00 PM" },
  { day: "Tuesday", hours: "11:00 AM – 10:00 PM" },
  { day: "Wednesday", hours: "11:00 AM – 10:00 PM" },
  { day: "Thursday", hours: "11:00 AM – 10:00 PM" },
  { day: "Friday", hours: "11:00 AM – 11:00 PM" },
  { day: "Saturday", hours: "10:00 AM – 11:00 PM" },
  { day: "Sunday", hours: "10:00 AM – 9:00 PM" },
] as const;

export const WHATSAPP_RESERVATION_URL = (
  phone: string = WHATSAPP_NUMBER,
  message: string = "Hello! I'd like to make a reservation."
) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
