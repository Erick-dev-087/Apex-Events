import Image from "next/image";
import { menuDays } from "@/lib/site-data";

export function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-24 bg-bone-white py-20 md:py-28">
      <div className="mx-auto max-w-layout px-4 md:px-8 lg:px-margin-desktop">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-label text-label-bold uppercase tracking-[0.18em] text-primary">
              Weekly Culinary Experience
            </p>
            <h2 className="mt-3 font-headline text-4xl font-extrabold tracking-[-0.02em] text-on-surface md:text-headline-lg">
              Menus built for memorable tables.
            </h2>
          </div>
          <p className="max-w-xl font-body text-body-md text-on-surface-variant">
            Kenyan staples, polished mains, generous sides, and dependable variety
            for celebrations, boardrooms, and recurring office dining.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {menuDays.map((day) => (
            <article
              key={day.day}
              className="group overflow-hidden rounded-2xl border border-outline-variant bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-flat-plus"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={day.image}
                  alt={day.feature}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="rounded-full bg-vibrant-orange px-3 py-1 font-label text-xs font-extrabold uppercase tracking-wide text-white">
                    {day.day}
                  </span>
                  <h3 className="mt-3 font-headline text-2xl font-bold text-white">{day.feature}</h3>
                </div>
              </div>
              <div className="space-y-6 p-6">
                {day.groups.map((group) => (
                  <div key={group.title}>
                    <h4 className="mb-3 font-label text-label-bold uppercase tracking-wide text-primary">
                      {group.title}
                    </h4>
                    <ul className="divide-y divide-outline-variant/60">
                      {group.items.map((item) => (
                        <li className="py-3 font-body text-sm text-on-surface-variant" key={item}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
