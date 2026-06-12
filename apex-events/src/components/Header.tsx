"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "./Button";
import { whatsappHref } from "@/lib/site-data";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact Us", href: "#contact" },
];

const serviceLinks = [
  { label: "Corporate Meetings", href: "#corporate" },
  { label: "Social Events", href: "#social-events" },
  { label: "Staff Breakfast/Lunch", href: "#staff-dining" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/40 bg-bone-white/80 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-layout items-center justify-between px-4 md:px-8 lg:px-margin-desktop">
        <Link className="flex items-center gap-3" href="#home" aria-label="Apex Events and Catering home">
          <Image
            src="/Apex-Events-and-Catering-Logo.png"
            alt="Apex Events and Catering Logo"
            width={52}
            height={52}
            className="h-12 w-12 object-contain"
            priority
          />
          <span className="hidden font-headline text-xl font-extrabold tracking-tight text-culinary-red sm:block">
            Apex Events
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.slice(0, 3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-label text-label-bold text-on-surface-variant transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
          <div className="group relative">
            <button className="font-label text-label-bold text-on-surface-variant transition-colors hover:text-primary">
              Services
            </button>
            <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border border-outline-variant bg-white p-3 shadow-flat-plus">
                {serviceLinks.map((item) => (
                  <Link
                    className="block rounded-lg px-4 py-3 font-body text-sm text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {navItems.slice(3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-label text-label-bold text-on-surface-variant transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href={whatsappHref("Hello Apex Events and Catering, I would like to book an event.")}
            className="hidden sm:inline-flex"
          >
            Book Now
          </Button>
          <button
              aria-label="Open mobile navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-outline-variant bg-white text-primary lg:hidden"
              type="button"
            >
              <span className="sr-only">Toggle navigation menu</span>
              <span className="relative flex h-5 w-5 flex-col justify-center">
                <span
                  className={`h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                    mobileOpen ? "translate-y-1.5 rotate-45" : ""
                  }`}
                />
                <span
                  className={`mt-1 h-0.5 w-5 rounded-full bg-current transition-opacity duration-300 ${
                    mobileOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`mt-1 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                    mobileOpen ? "-translate-y-1.5 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>

        {mobileOpen ? (
          <div className="absolute inset-x-0 top-full border-b border-outline-variant bg-white/95 px-4 py-5 shadow-flat-plus backdrop-blur-xl lg:hidden">
            <nav className="mx-auto flex max-w-layout flex-col gap-1 md:px-4" aria-label="Mobile navigation">
              {[...navItems, ...serviceLinks].map((item) => (
                <Link
                  className="rounded-xl px-4 py-3 font-label text-label-bold text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
                  href={item.href}
                  key={`${item.label}-${item.href}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                href={whatsappHref("Hello Apex Events and Catering, I would like to book an event.")}
                className="mt-3 w-full"
              >
                Book Now
              </Button>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
