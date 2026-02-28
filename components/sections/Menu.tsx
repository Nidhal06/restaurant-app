"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import type { MenuItem, Category } from "@/types";
import Spinner from "@/components/ui/Spinner";

const ITEMS_PER_PAGE = 15;

export default function MenuSection() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [active, setActive] = useState("all");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function load() {
      try {
        const [menuRes, catRes] = await Promise.all([
          fetch("/api/menu"),
          fetch("/api/categories"),
        ]);
        const menuJson = await menuRes.json();
        const catJson = await catRes.json();
        if (menuJson.success)
          setItems(menuJson.data.filter((i: MenuItem) => i.available));
        if (catJson.success) setCategories(catJson.data);
      } catch (err) {
        console.warn(
          "Menu load skipped:",
          err instanceof Error ? err.message : err,
        );
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // When "All" is active, interleave items round-robin across categories
  // so each page shows a diverse mix rather than grouping by category.
  const filtered = useMemo(() => {
    if (active !== "all") return items.filter((i) => i.category === active);

    const buckets = new Map<string, MenuItem[]>();
    for (const item of items) {
      const list = buckets.get(item.category) ?? [];
      list.push(item);
      buckets.set(item.category, list);
    }

    const groups = Array.from(buckets.values());
    const result: MenuItem[] = [];
    let idx = 0;
    let remaining = true;
    while (remaining) {
      remaining = false;
      for (const group of groups) {
        if (idx < group.length) {
          result.push(group[idx]);
          if (idx + 1 < group.length) remaining = true;
        }
      }
      idx++;
    }
    return result;
  }, [items, active]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = useMemo(
    () =>
      filtered.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE,
      ),
    [filtered, currentPage],
  );

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [active]);

  return (
    <section id="menu" className="bg-stone-50 py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-amber-600">
            Discover
          </p>
          <h2 className="text-3xl font-bold text-stone-900 md:text-4xl">
            Our Menu
          </h2>
        </div>

        {/* Category filter */}
        {categories.length > 0 && (
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setActive("all")}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                active === "all"
                  ? "bg-amber-600 text-white"
                  : "bg-white text-stone-600 hover:bg-stone-100"
              }`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.slug)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  active === c.slug
                    ? "bg-amber-600 text-white"
                    : "bg-white text-stone-600 hover:bg-stone-100"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-20">
            <Spinner />
          </div>
        )}

        {/* Grid */}
        {!loading && filtered.length === 0 && (
          <p className="py-20 text-center text-stone-500">
            No menu items available yet. Check back soon!
          </p>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <Image
                  src={item.image || "/images/placeholder.jpg"}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-stone-900">
                    {item.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-700">
                    TND{item.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-stone-500">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <button
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
              }}
              disabled={currentPage === 1}
              className="rounded-lg px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-200 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-9 w-9 rounded-lg text-sm font-medium transition-colors ${
                  page === currentPage
                    ? "bg-amber-600 text-white"
                    : "text-stone-600 hover:bg-stone-200"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
              }}
              disabled={currentPage === totalPages}
              className="rounded-lg px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-200 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
