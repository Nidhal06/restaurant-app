"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/firebase/auth";
import clsx from "clsx";
import { RESTAURANT_NAME } from "@/lib/constants";

const links = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/reservations", label: "Reservations", icon: "📅" },
  { href: "/admin/menu", label: "Menu Items", icon: "🍽️" },
  { href: "/admin/categories", label: "Categories", icon: "📁" },
  { href: "/admin/messages", label: "Messages", icon: "✉️" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-stone-200 bg-white">
      {/* Brand */}
      <div className="flex h-16 items-center border-b border-stone-200 px-6">
        <Link href="/" className="text-lg font-bold text-amber-600">
          {RESTAURANT_NAME}
        </Link>
      </div>

      {/* Nav */}
      <nav
        className="flex-1 overflow-y-auto px-3 py-4"
        aria-label="Admin navigation"
      >
        <ul className="space-y-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={clsx(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  pathname === l.href
                    ? "bg-amber-50 text-amber-700"
                    : "text-stone-600 hover:bg-stone-50 hover:text-stone-900",
                )}
              >
                <span>{l.icon}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sign out */}
      <div className="border-t border-stone-200 p-4">
        <button
          onClick={() => signOut()}
          className="w-full rounded-lg bg-stone-100 px-4 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-200"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
