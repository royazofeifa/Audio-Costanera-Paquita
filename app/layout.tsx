import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Guía de audio y video | Costanera Paquita", description: "Guía práctica local para operar la computadora, la mezcladora SZ-6200U, JW Library y Zoom." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body>{children}</body></html>; }
