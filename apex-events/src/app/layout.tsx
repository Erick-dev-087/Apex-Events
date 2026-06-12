import type { Metadata } from "next";
import { Nunito_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Apex Events and Catering | Premium Catering in Nairobi",
  description:
    "High-end catering, corporate dining, weddings, Ruracios, staff breakfast and lunch services by Apex Events and Catering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${nunitoSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-bone-white font-body text-on-surface">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
