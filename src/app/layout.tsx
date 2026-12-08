import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from '@vercel/analytics/next';
import "./globals.css";

export const metadata: Metadata = {
  title: "Abhijit Ghosh | STEAM & Technology Educator",
  description:
    "The teaching and technology portfolio of Abhijit Ghosh - STEAM education, science, mathematics, computing and front-end development.",
  openGraph: {
    title: "Abhijit Ghosh | STEAM & Technology Educator",
    description: "Making complex ideas click. Science, computing, STEAM and teaching.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#071a1f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
      <Analytics />
    </html>
  );
}
