import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Colegio Particular San Martín de Porres | Educación de Excelencia en Trujillo",
  description: "Colegio particular de secundaria en El Porvenir, Trujillo, La Libertad. Más de 25 años formando líderes con valores, excelencia académica y preparación universitaria.",
  keywords: ["colegio", "secundaria", "trujillo", "el porvenir", "educación", "la libertad", "peru", "admisión", "matrícula"],
  authors: [{ name: "Colegio San Martín de Porres" }],
  creator: "Colegio San Martín de Porres",
  openGraph: {
    title: "Colegio Particular San Martín de Porres",
    description: "Formando líderes con valores para el futuro. Más de 25 años de excelencia educativa.",
    url: "https://csmp.edu.pe",
    siteName: "Colegio San Martín de Porres",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Colegio San Martín de Porres",
      },
    ],
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Colegio Particular San Martín de Porres",
    description: "Formando líderes con valores para el futuro",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-body antialiased bg-navy-950 text-white`}
      >
        {children}
      </body>
    </html>
  );
}
