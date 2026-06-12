import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

const variants = {
  primary:
    "bg-primary text-white hover:bg-culinary-red shadow-lg shadow-primary/20",
  secondary:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  light: "bg-white text-primary hover:bg-bone-white shadow-lg shadow-black/10",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const isExternal = href.startsWith("http");

  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-label text-label-bold transition-transform hover:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/25 ${variants[variant]} ${className}`;

  if (isExternal) {
    return (
      <a className={classes} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}
