"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:px-8">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative aspect-4/3 overflow-hidden rounded-2xl"
        >
          <Image
            src="/images/about.png"
            alt="Interior of the restaurant showing warm lighting and elegant decor"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-amber-600">
            Our Story
          </p>
          <h2 className="mb-6 text-3xl font-bold text-stone-900 md:text-4xl">
            A Tradition of Excellence
          </h2>
          <div className="space-y-4 text-stone-600 leading-relaxed">
            <p>
              Founded with a vision to create a dining experience that
              transcends the ordinary, our restaurant combines time-honored
              culinary traditions with modern innovation.
            </p>
            <p>
              Every dish tells a story — from the carefully sourced ingredients
              to the artful presentation on your plate. Our chefs bring decades
              of experience and an unwavering commitment to quality.
            </p>
            <p>
              Whether you&apos;re celebrating a special occasion or enjoying an
              everyday meal, we promise an atmosphere of warmth, elegance, and
              genuine hospitality.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
