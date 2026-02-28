"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Input, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { validateContactForm } from "@/lib/validations";
import { toast } from "@/components/ui/Toast";
import type { ContactFormData } from "@/types";

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateContactForm(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed");
      toast("Message sent successfully!", "success");
      setForm({ name: "", phone: "", message: "" });
    } catch {
      toast("Something went wrong. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-amber-600">
            Get in Touch
          </p>
          <h2 className="text-3xl font-bold text-stone-900 md:text-4xl">
            Contact Us
          </h2>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-stone-200 bg-stone-50 p-8"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              id="name"
              label="Name"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={errors.name}
              required
            />
            <Input
              id="phone"
              label="Phone"
              type="tel"
              placeholder="Your phone number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              error={errors.phone}
              required
            />
          </div>
          <Textarea
            id="message"
            label="Message"
            placeholder="How can we help you?"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            error={errors.message}
            required
          />
          <Button type="submit" loading={loading} className="w-full sm:w-auto">
            Send Message
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
