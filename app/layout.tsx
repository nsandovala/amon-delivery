import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AMON Delivery",
  description: "Tecnología con propósito humano.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-among bg-radial-fade text-white antialiased">
        {children}
      </body>
    </html>
  );
}
