import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saasartist.com"),
  title: {
    default: "SaaS Artist — Sai Teja Gangapuram",
    template: "%s | Sai Teja Gangapuram",
  },
  description:
    "I build systems that give people power over the systems that govern their lives. Founder of AIQuity Life. From grief, purpose.",
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.svg",
  },
  openGraph: {
    title: "SaaS Artist — Sai Teja Gangapuram",
    description:
      "I build systems that give people power over the systems that govern their lives. Founder of AIQuity Life.",
    url: "https://saasartist.com",
    siteName: "SaaS Artist",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SaaS Artist — Sai Teja Gangapuram",
    description:
      "I build systems that give people power over the systems that govern their lives. Founder of AIQuity Life.",
    creator: "@MaverickGST",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
