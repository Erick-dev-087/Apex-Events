import Image from "next/image";
import { Button } from "./Button";
import { whatsappHref } from "@/lib/site-data";

type ServiceCardProps = {
  id: string;
  title: string;
  label: string;
  image: string;
  description: string;
  points: string[];
};

export function ServiceCard({
  id,
  title,
  label,
  image,
  description,
  points,
}: ServiceCardProps) {
  return (
    <article
      id={id}
      className="group scroll-mt-28 overflow-hidden rounded-2xl border border-outline-variant bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-flat-plus"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute right-4 top-4 rounded-full bg-white/95 px-4 py-1 font-label text-xs font-extrabold uppercase tracking-wide text-primary shadow-sm backdrop-blur">
          {label}
        </span>
      </div>
      <div className="space-y-6 p-7">
        <div>
          <h3 className="font-headline text-2xl font-bold text-on-surface transition-colors group-hover:text-primary">
            {title}
          </h3>
          <p className="mt-3 font-body text-body-md text-on-surface-variant">
            {description}
          </p>
        </div>
        <ul className="space-y-3">
          {points.map((point) => (
            <li className="flex items-center gap-3 font-body text-sm text-on-surface" key={point}>
              <span className="h-2 w-2 rounded-full bg-vibrant-orange" />
              {point}
            </li>
          ))}
        </ul>
        <Button
          href={whatsappHref(`Hello Apex Events and Catering, I would like to inquire about ${title}.`)}
          variant="secondary"
          className="w-full"
        >
          Inquire on WhatsApp
        </Button>
      </div>
    </article>
  );
}
