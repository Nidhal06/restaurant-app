"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  { src: "/images/gallery/1.png", alt: "Signature dish plated elegantly" },
  { src: "/images/gallery/2.png", alt: "Chef preparing fresh ingredients" },
  { src: "/images/gallery/3.png", alt: "Cozy dining area with candlelight" },
  {
    src: "/images/gallery/4.png",
    alt: "Dessert selection on a marble counter",
  },
  {
    src: "/images/gallery/5.png",
    alt: "Exterior view of the restaurant at night",
  },
  { src: "/images/gallery/6.png", alt: "Fresh cocktails at the bar" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-amber-600">
            Moments
          </p>
          <h2 className="text-3xl font-bold text-stone-900 md:text-4xl">
            Gallery
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-stone-900/0 transition-colors duration-300 group-hover:bg-stone-900/20" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
