/* ───────────────────────────────────────────
   Shared type definitions
   ─────────────────────────────────────────── */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface MenuItemFormData {
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  order: number;
}

export interface CategoryFormData {
  name: string;
  slug: string;
  order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  message: string;
  createdAt: number;
  read: boolean;
}

export interface ContactFormData {
  name: string;
  phone: string;
  message: string;
}

/* ── Reservations ────────────────────────── */

export type ReservationStatus = "pending" | "confirmed" | "cancelled";

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;        // YYYY-MM-DD
  time: string;        // HH:mm
  guests: number;
  notes: string;
  status: ReservationStatus;
  createdAt: number;
}

export interface ReservationFormData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  notes: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
