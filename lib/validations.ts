import type { ContactFormData, ReservationFormData } from "@/types";

export function validateContactForm(
  data: ContactFormData
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters.";

  if (!data.phone || !/^[\d\s+()-]{7,20}$/.test(data.phone.trim()))
    errors.phone = "Please enter a valid phone number.";

  if (!data.message || data.message.trim().length < 10)
    errors.message = "Message must be at least 10 characters.";

  return errors;
}

export function validateReservationForm(
  data: ReservationFormData
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters.";

  if (!data.phone || !/^[\d\s+()-]{7,20}$/.test(data.phone.trim()))
    errors.phone = "Please enter a valid phone number.";

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = "Please enter a valid email address.";

  if (!data.date) {
    errors.date = "Please select a date.";
  } else {
    const selected = new Date(data.date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) errors.date = "Date cannot be in the past.";
  }

  if (!data.time) errors.time = "Please select a time.";

  if (!data.guests || data.guests < 1 || data.guests > 20)
    errors.guests = "Number of guests must be between 1 and 20.";

  return errors;
}
