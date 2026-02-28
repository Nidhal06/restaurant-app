"use client";

import { motion } from "framer-motion";
import {
  GOOGLE_MAPS_EMBED_URL,
  BUSINESS_HOURS,
  RESTAURANT_PHONE,
} from "@/lib/constants";

export default function Location() {
  return (
    <section id="location" className="bg-stone-50 py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-amber-600">
            Visit Us
          </p>
          <h2 className="text-3xl font-bold text-stone-900 md:text-4xl">
            Our Location
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="min-h-[400px] overflow-hidden rounded-xl shadow-md lg:min-h-0"
          >
            {GOOGLE_MAPS_EMBED_URL ? (
              <iframe
                src={GOOGLE_MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Restaurant location on Google Maps"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-stone-200 text-stone-500">
                Map will appear here
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-8">
              <h3 className="mb-2 text-lg font-semibold text-stone-900">
                Address
              </h3>
              <p className="text-stone-600">
                5 Rue Omar Ibn Abi Rabiaa
                <br />
                Site archéologique de Carthage 2070
                <br />
                La Marsa, Tunis, Tunisia
              </p>
            </div>

            <div className="mb-8">
              <h3 className="mb-2 text-lg font-semibold text-stone-900">
                Phone
              </h3>
              <a
                href={`tel:${RESTAURANT_PHONE}`}
                className="text-amber-600 hover:underline"
              >
                {RESTAURANT_PHONE}
              </a>
            </div>

            <div>
              <h3 className="mb-3 text-lg font-semibold text-stone-900">
                Hours
              </h3>
              <ul className="space-y-1.5 text-sm">
                {BUSINESS_HOURS.map((h) => (
                  <li key={h.day} className="flex justify-between">
                    <span className="font-medium text-stone-700">{h.day}</span>
                    <span className="text-stone-500">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
