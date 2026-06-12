import { whatsappHref } from "@/lib/site-data";

export function WhatsAppFab() {
  return (
    <a
      aria-label="Chat with Apex Events and Catering on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition-transform hover:scale-110"
      href={whatsappHref("Hello Apex Events and Catering, I would like to make an inquiry.")}
      target="_blank"
      rel="noreferrer"
    >
      <span className="pointer-events-none absolute bottom-20 right-0 w-max rounded-lg border border-outline-variant bg-white px-4 py-2 font-label text-sm font-bold text-on-surface opacity-0 shadow-flat-plus transition-opacity group-hover:opacity-100">
        Chat with us
      </span>
      <svg className="h-8 w-8 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.767 5.77 0 1.268.408 2.445 1.108 3.399l-.718 2.622 2.684-.705c.81.484 1.748.761 2.75.761 3.182 0 5.767-2.586 5.767-5.77a5.758 5.758 0 0 0-5.824-6.077Zm3.42 8.354c-.149.42-.743.766-1.025.805-.282.039-.56.059-1.577-.34-1.226-.481-2.016-1.722-2.078-1.804-.061-.082-.505-.672-.505-1.282 0-.61.319-.908.432-1.031.113-.123.245-.154.328-.154h.242c.082 0 .193-.031.294.215.113.277.388.944.421 1.011.033.067.056.144.011.236-.045.093-.067.154-.134.236-.067.082-.143.183-.204.242-.07.067-.143.14-.061.282.082.143.363.601.78 1.011.536.527 1.034.722 1.18.804.143.082.228.067.31-.031.082-.098.354-.413.448-.553.093-.143.183-.123.31-.077l.84.395c.123.056.204.088.236.143.033.056.033.328-.113.748Z" />
        <path d="M12 2a10 10 0 0 0-8.69 14.95L2 22l5.2-1.25A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.08.74.78-3-.2-.31A8.2 8.2 0 1 1 12 20.2Z" />
      </svg>
    </a>
  );
}
