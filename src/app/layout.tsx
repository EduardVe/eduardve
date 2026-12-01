import type { Metadata } from "next";
import { assetPath } from "@/lib/assets";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eduard Delgado | Full Stack Developer",
  description:
    "Portafolio de Eduard Delgado, Full Stack Developer especializado en soluciones limpias y escalables.",
  icons: {
    icon: [
      { url: assetPath("/icon.svg"), type: "image/svg+xml" },
      { url: assetPath("/favicon.ico"), sizes: "32x32" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-stone-50">{children}</body>
    </html>
  );
}
