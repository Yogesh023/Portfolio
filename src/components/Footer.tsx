"use client";

import { motion } from "framer-motion";
import { HiHeart } from "react-icons/hi";
import { navLinks, personalInfo } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--text-secondary)] flex items-center gap-1">
            © {new Date().getFullYear()} {personalInfo.name}. Built with
            <HiHeart className="w-4 h-4 text-red-500" />
            using Next.js
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                whileHover={{ y: -2 }}
                className="text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
