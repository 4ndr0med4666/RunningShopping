import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amalfi · Running Shopping | Skincare Premium",
  description: "Distribuidora de productos de belleza premium. Descubre nuestra línea de skincare, serums y tratamientos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
