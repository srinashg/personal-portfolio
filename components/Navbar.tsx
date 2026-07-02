"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import LinkedinGlyph from "@/components/icons/LinkedinGlyph";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
      <Link href="/" className="text-lg font-bold text-white" onClick={() => setOpen(false)}>
        Srinesh Ganesh
      </Link>

      <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
        {navLinks.map((link) => {
          const active = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={
                  active
                    ? "text-emerald-400"
                    : "text-slate-300 transition hover:text-white"
                }
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="hidden items-center gap-4 md:flex">
        <a href="tel:+14694109165" aria-label="Call" className="text-white transition hover:text-emerald-400">
          <Phone className="h-5 w-5" />
        </a>
        <a href="mailto:srinashg@gmail.com" aria-label="Email" className="text-white transition hover:text-emerald-400">
          <Mail className="h-5 w-5" />
        </a>
        <a
          href="https://www.linkedin.com/in/srineshg/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="flex h-6 w-6 items-center justify-center rounded bg-white transition hover:bg-emerald-400"
        >
          <LinkedinGlyph className="h-4 w-4 text-black" />
        </a>
      </div>

      <button
        type="button"
        aria-label="Toggle menu"
        className="text-white md:hidden"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full mx-4 mt-2 rounded-2xl bg-zinc-900/95 p-6 shadow-xl backdrop-blur md:hidden">
          <ul className="flex flex-col gap-4 text-sm font-medium">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={active ? "text-emerald-400" : "text-slate-300"}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-6">
            <a href="tel:+14694109165" aria-label="Call" className="text-white">
              <Phone className="h-5 w-5" />
            </a>
            <a href="mailto:srinashg@gmail.com" aria-label="Email" className="text-white">
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/srineshg/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-6 w-6 items-center justify-center rounded bg-white"
            >
              <LinkedinGlyph className="h-4 w-4 text-black" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
