import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deeksha Enterprises | Premium Modal Satin Fabric",
  description: "Discover premium Modal Satin by Deeksha Enterprises — exceptional softness, fluid drape, elegant sheen and fabric supply for brands and businesses.",
  keywords: ["Modal Satin", "Modal Satin fabric", "textile manufacturer", "fabric supplier", "Deeksha Enterprises"],
  openGraph: {
    title: "Deeksha Enterprises | The Art of Modal Satin",
    description: "Premium Modal Satin engineered for a softer standard.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
