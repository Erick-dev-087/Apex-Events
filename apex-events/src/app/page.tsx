import Image from "next/image";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { GalleryMasonry } from "@/components/GalleryMasonry";
import { Header } from "@/components/Header";
import { MenuSection } from "@/components/MenuSection";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { heroImage, serviceCards, whatsappHref } from "@/lib/site-data";

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-bone-white text-on-surface">
        <section
          id="home"
          className="relative flex min-h-[760px] scroll-mt-24 items-center overflow-hidden pt-20"
        >
          <div className="absolute inset-0">
            <Image
              src={heroImage}
              alt="Premium catering table with colorful dishes"
              fill
              priority
              sizes="100vw"
              className="scale-105 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-on-surface/90 via-on-surface/55 to-on-surface/10" />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-layout px-4 py-24 md:px-8 lg:px-margin-desktop">
            <div className="max-w-4xl">
              <span className="inline-flex rounded-full border border-vibrant-orange/40 bg-vibrant-orange/15 px-4 py-2 font-label text-label-bold uppercase tracking-[0.18em] text-vibrant-orange">
                Premium catering and event management
              </span>
              <h1 className="mt-7 max-w-4xl font-headline text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-white md:text-7xl">
                Elevate your events with culinary confidence.
              </h1>
              <p className="mt-6 max-w-2xl font-body text-xl leading-8 text-white/85">
                Apex Events and Catering crafts unforgettable Nairobi celebrations,
                corporate dining, weddings, Ruracios, and staff meals with premium food
                presentation and dependable service.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button
                  href={whatsappHref("Hello Apex Events and Catering, I would like to book an event.")}
                  className="px-10 py-5 text-lg"
                >
                  Book Your Event
                </Button>
                <Button href="#menu" variant="light" className="px-10 py-5 text-lg">
                  View Menus
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bone-white to-transparent" />
        </section>

        <section id="about" className="scroll-mt-24 py-20 md:py-28">
          <div className="mx-auto max-w-layout px-4 md:px-8 lg:px-margin-desktop">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="font-label text-label-bold uppercase tracking-[0.18em] text-primary">
                  About Us
                </p>
                <h2 className="mt-3 font-headline text-4xl font-extrabold tracking-[-0.02em] text-primary md:text-headline-lg">
                  The Apex Journey
                </h2>
                <div className="mt-6 space-y-5 font-body text-body-md text-on-surface-variant md:text-body-lg">
                  <p>
                    Founded in the heart of Nairobi, Apex Events began with a simple vision:
                    to elevate the Kenyan event scene through uncompromising culinary artistry.
                    We saw the space between standard catering and the immersive sensory
                    experiences that modern hosts crave.
                  </p>
                  <p>
                    Our journey has taken us from sourcing fresh produce in local markets to
                    mastering the delicate fusion of traditional Swahili spices, Kenyan
                    celebration staples, and contemporary presentation. Every event is a new
                    chapter in our story of quality, culture, and professional reliability.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-red-glow">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzQNYQAdC-6UN7ivqpSnYEYCsZB3y-y_PyvlRKMeE8uIRlZmIYUcRFIoYxyIcaXl9rxAHGakzgMdYBIZW2cW-9MbA5IBEP1XxK0gDBGT8zZWDo7vlnE374LI6yDMzLl98xlji4r0OmR0gAAbyk8dNRbSeAQ4AycKg0WTCjfqN_aVat_s4o7tT8Nh_7KJ-93Qr0PCWUIVt1Ce43cFa1pvNb5b0Hdt-vnsdQo3c6arlOHtXqt-TdhuFV2i_vOI382Xos-6BV5aw4pOYZ"
                    alt="Apex chef preparing fresh ingredients"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-20">
              <h3 className="text-center font-headline text-4xl font-extrabold tracking-[-0.02em] text-primary">
                Our Foundation
              </h3>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <article className="rounded-2xl border border-outline-variant bg-white p-8 shadow-sm">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <span className="font-headline text-2xl font-extrabold">O</span>
                  </div>
                  <h4 className="font-headline text-2xl font-bold text-on-surface">Our Mission</h4>
                  <p className="mt-4 font-body text-body-md text-on-surface-variant">
                    To transform every event into a culinary masterpiece through innovation,
                    impeccable service, and deep respect for the ingredients that make our
                    menus extraordinary. We do not just cater; we curate memories.
                  </p>
                </article>
                <article className="rounded-2xl bg-primary p-8 text-white shadow-red-glow">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white">
                    <span className="font-headline text-2xl font-extrabold">A</span>
                  </div>
                  <h4 className="font-headline text-2xl font-bold">Our Vision</h4>
                  <p className="mt-4 font-body text-body-md text-white/85">
                    To be the undisputed benchmark for luxury event catering in East Africa,
                    recognized for our creative bravery, cultural fluency, and professional
                    precision.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-layout px-4 md:px-8 lg:px-margin-desktop">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-label text-label-bold uppercase tracking-[0.18em] text-primary">
                  Services
                </p>
                <h2 className="mt-3 font-headline text-4xl font-extrabold tracking-[-0.02em] text-on-surface md:text-headline-lg">
                  Tailored catering for every table.
                </h2>
              </div>
              <p className="max-w-xl font-body text-body-md text-on-surface-variant">
                Clear, high-touch catering paths for clients who need food that looks
                generous, arrives on time, and feels unmistakably Apex.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {serviceCards.map((service) => (
                <ServiceCard key={service.id} {...service} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-inverse-surface py-20 text-white md:py-28">
          <div className="mx-auto grid max-w-layout gap-12 px-4 md:px-8 lg:grid-cols-2 lg:px-margin-desktop">
            <div>
              <p className="font-label text-label-bold uppercase tracking-[0.18em] text-vibrant-orange">
                Social Events
              </p>
              <h2 className="mt-3 font-headline text-4xl font-extrabold tracking-[-0.02em] md:text-headline-lg">
                Bring the event. We will bring the food.
              </h2>
              <p className="mt-6 font-body text-body-lg text-white/75">
                From traditional Ruracios to modern weddings, Apex builds menus around
                heritage, taste, dietary needs, table styling, and guest flow.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {["Personalized tasting sessions", "Custom cocktail and mocktail pairing", "Thematic buffet decor", "Live grilling stations"].map(
                (item) => (
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-6" key={item}>
                    <span className="font-headline text-3xl font-bold text-vibrant-orange">+</span>
                    <p className="mt-3 font-label text-label-bold">{item}</p>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>

        <MenuSection />
        <GalleryMasonry />

        <section id="contact" className="scroll-mt-24 bg-bone-white py-20 md:py-28">
          <div className="mx-auto grid max-w-layout gap-10 px-4 md:px-8 lg:grid-cols-12 lg:px-margin-desktop">
            <div className="lg:col-span-5">
              <p className="font-label text-label-bold uppercase tracking-[0.18em] text-primary">
                Contact Us
              </p>
              <h2 className="mt-3 font-headline text-4xl font-extrabold tracking-[-0.02em] text-on-surface md:text-headline-lg">
                Let&apos;s craft your perfect event.
              </h2>
              <p className="mt-5 font-body text-body-lg text-on-surface-variant">
                Send details through the form and it will open a WhatsApp inquiry to Apex Events
                and Catering. Fast, direct, and easy to continue from your phone.
              </p>
              <div className="mt-8 space-y-4">
                {["Nairobi, Kenya", "WhatsApp: 0794156600", "Corporate, social, wedding, and staff dining inquiries"].map(
                  (item) => (
                    <div className="rounded-2xl border border-outline-variant bg-white p-5 font-body text-on-surface-variant" key={item}>
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>
            <div className="rounded-2xl border border-outline-variant bg-white p-6 shadow-flat-plus md:p-10 lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
