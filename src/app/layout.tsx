import type {Metadata} from "next";
import { Orbitron } from "next/font/google";
import "./globals.css";
import {PlanetsProvider} from "@/context/planets-context";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SW Planets",
  description: "Browse through the planets of Star Wars",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
    <body
      className={`${orbitron.className} antialiased bg-neutral-950 text-neutral-100`}
    >
    <PlanetsProvider>
      {children}
    </PlanetsProvider>
    </body>
    </html>
  );
}
