import { Inter } from "next/font/google";
import styles from "./styles.module.css";
import "../styles/global.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://teeny-tiny-blog-app.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Teeny Tiny Blog App",
    template: "%s | Teeny Tiny Blog",
  },
  description:
    "A modern blog application built with Next.js — discover articles, stories, and ideas.",
  keywords: ["blog", "nextjs", "articles", "stories", "web development"],
  authors: [{ name: "Gamze Mise", url: "https://github.com/Gamze-Mise" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Teeny Tiny Blog",
    title: "Teeny Tiny Blog App",
    description: "Discover articles, stories, and ideas on Teeny Tiny Blog.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Teeny Tiny Blog App",
    description: "Discover articles, stories, and ideas on Teeny Tiny Blog.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body className={styles.container}>
        <a href="#main-content" className={styles.skipLink}>
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
