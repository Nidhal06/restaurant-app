import { RESTAURANT_NAME, BUSINESS_HOURS } from "@/lib/constants";
import { Globe, Linkedin, Github, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-stone-900 text-stone-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {/* Brand */}
        <div>
          <h3 className="mb-3 text-lg font-bold text-amber-400">
            {RESTAURANT_NAME}
          </h3>
          <p className="text-sm leading-relaxed">
            Fine dining experience with a passion for quality ingredients and
            unforgettable flavors.
          </p>
        </div>

        {/* Hours */}
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-200">
            Opening Hours
          </h4>
          <ul className="space-y-1 text-sm">
            {BUSINESS_HOURS.map((h) => (
              <li key={h.day} className="flex justify-between">
                <span>{h.day}</span>
                <span className="text-stone-500">{h.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-200">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="#menu"
                className="hover:text-amber-400 transition-colors"
              >
                Our Menu
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-amber-400 transition-colors"
              >
                Contact Us
              </a>
            </li>
            <li>
              <a
                href="#reservation"
                className="hover:text-amber-400 transition-colors"
              >
                Reserve a Table
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800 px-4 py-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} {RESTAURANT_NAME}. All rights reserved.
      </div>

      {/* Developer banner */}
      <div className="border-t border-stone-800 bg-stone-950 px-4 py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-xs text-stone-500">
            Built with <span className="text-amber-500">&#9829;</span> by{" "}
            <span className="font-semibold text-stone-300">Nidhal Gharbi</span>
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://nidhalgharbi.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-500 transition-colors hover:text-amber-400"
              aria-label="Portfolio"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/nidhal-gharbi-536140385/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-500 transition-colors hover:text-amber-400"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/Nidhal06/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-500 transition-colors hover:text-amber-400"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="mailto:nidhalgharbi5@gmail.com"
              className="text-stone-500 transition-colors hover:text-amber-400"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
