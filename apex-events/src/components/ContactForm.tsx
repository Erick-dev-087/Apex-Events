"use client";

import { whatsappHref } from "@/lib/site-data";

export function ContactForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Hello Apex Events and Catering, I would like to request a quote.",
      `Name: ${form.get("name") || ""}`,
      `Phone/Email: ${form.get("contact") || ""}`,
      `Event type: ${form.get("eventType") || ""}`,
      `Guests: ${form.get("guests") || ""}`,
      `Details: ${form.get("details") || ""}`,
    ].join("\n");

    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full rounded-none border-0 border-b-2 border-outline-variant bg-bone-white px-0 py-3 font-body text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-0";

  return (
    <form className="space-y-7" onSubmit={handleSubmit}>
      <div className="grid gap-7 md:grid-cols-2">
        <label className="block">
          <span className="font-label text-label-bold uppercase tracking-wide text-on-surface-variant">
            Full Name
          </span>
          <input className={inputClass} name="name" placeholder="Your name" required type="text" />
        </label>
        <label className="block">
          <span className="font-label text-label-bold uppercase tracking-wide text-on-surface-variant">
            Phone or Email
          </span>
          <input
            className={inputClass}
            name="contact"
            placeholder="0794 156 600"
            required
            type="text"
          />
        </label>
      </div>
      <div className="grid gap-7 md:grid-cols-2">
        <label className="block">
          <span className="font-label text-label-bold uppercase tracking-wide text-on-surface-variant">
            Event Type
          </span>
          <select className={inputClass} name="eventType" required>
            <option>Corporate Meeting</option>
            <option>Wedding / Ruracio</option>
            <option>Staff Breakfast/Lunch</option>
            <option>Private Social Event</option>
          </select>
        </label>
        <label className="block">
          <span className="font-label text-label-bold uppercase tracking-wide text-on-surface-variant">
            Estimated Guests
          </span>
          <input className={inputClass} name="guests" placeholder="e.g. 250" type="text" />
        </label>
      </div>
      <label className="block">
        <span className="font-label text-label-bold uppercase tracking-wide text-on-surface-variant">
          Your Vision
        </span>
        <textarea
          className={inputClass}
          name="details"
          placeholder="Tell us about the menu, date, location, and service style."
          rows={4}
        />
      </label>
      <button
        className="w-full rounded-lg bg-primary px-6 py-5 font-headline text-xl font-bold text-white shadow-lg shadow-primary/20 transition-transform hover:scale-95 hover:bg-culinary-red focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/25"
        type="submit"
      >
        Send Inquiry on WhatsApp
      </button>
    </form>
  );
}
