import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { IntroSplash } from "@/components/intro-splash";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#101817",
};

export const metadata: Metadata = {
  title: "Daniel Ramirez | Ingeniero de Sistemas · Software y datos",
  description:
    "Portafolio de Daniel Estiven Ramirez Muñoz: desarrollo de software, APIs, bases de datos y proyectos de análisis de datos con Python.",
  authors: [{ name: "Daniel Estiven Ramirez Muñoz" }],
  keywords: [
    "Daniel Ramirez",
    "Ingeniero de Sistemas",
    "Angular",
    "Node.js",
    ".NET",
    "Next.js",
    "Bogotá",
    "Colombia",
  ],
  openGraph: {
    title: "Daniel Ramirez | Ingeniero de Sistemas · Software y datos",
    description:
      "Portafolio de Daniel Estiven Ramirez Muñoz: desarrollo de software, APIs, bases de datos y proyectos de análisis de datos con Python.",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-ambient-grid min-h-screen`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="daniel-portfolio-theme-v4"
        >
          <IntroSplash />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
