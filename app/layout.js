import { Inter } from "next/font/google";
import styles from "./styles.module.css";
import "../styles/global.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Teeny Tiny Blog App",
  description: "A simple blog application showcasing modern web development with Next.js 16.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body className={styles.container}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
