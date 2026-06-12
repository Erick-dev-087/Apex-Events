import Image from "next/image";
import Link from "next/link";
import { phoneNumber, whatsappHref } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-inverse-surface py-14 text-inverse-on-surface">
      <div className="mx-auto grid max-w-layout gap-10 px-4 md:grid-cols-4 md:px-8 lg:px-margin-desktop">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <Image
              src="/Apex-Events-and-Catering-Logo.png"
              alt="Apex Events and Catering Logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-lg bg-white object-contain p-1"
            />
            <span className="font-headline text-2xl font-extrabold text-white">Apex Events</span>
          </div>
          <p className="mt-5 font-body text-sm leading-6 text-inverse-on-surface/75">
            Premium catering and event experiences shaped by Kenyan hospitality, bold flavor,
            and professional reliability.
          </p>
        </div>
        <div>
          <h4 className="font-label text-label-bold uppercase tracking-widest text-white">Explore</h4>
          <ul className="mt-5 space-y-3 font-body text-sm text-inverse-on-surface/75">
            <li><Link href="#about" className="hover:text-white">About Us</Link></li>
            <li><Link href="#menu" className="hover:text-white">Menu</Link></li>
            <li><Link href="#gallery" className="hover:text-white">Gallery</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label text-label-bold uppercase tracking-widest text-white">Services</h4>
          <ul className="mt-5 space-y-3 font-body text-sm text-inverse-on-surface/75">
            <li><Link href="#corporate" className="hover:text-white">Corporate Meetings</Link></li>
            <li><Link href="#social-events" className="hover:text-white">Social Events</Link></li>
            <li><Link href="#staff-dining" className="hover:text-white">Staff Breakfast/Lunch</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label text-label-bold uppercase tracking-widest text-white">Contact</h4>
          <ul className="mt-5 space-y-3 font-body text-sm text-inverse-on-surface/75">
            <li>Nairobi, Kenya</li>
            <li>
              <a className="hover:text-white" href={whatsappHref("Hello Apex Events and Catering, I need assistance.")}>
                WhatsApp: {phoneNumber}
              </a>
            </li>
            <li>Bookings, tasting sessions, and event inquiries.</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-layout border-t border-white/10 px-4 pt-7 text-sm text-inverse-on-surface/55 md:px-8 lg:px-margin-desktop">
        (c) 2026 Apex Events and Catering. All rights reserved.
      </div>
    </footer>
  );
}
