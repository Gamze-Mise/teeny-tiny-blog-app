import Link from "next/link";
import styles from "./styles.module.css";

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link className={styles.logo} href="/">
                    Teeny Tiny Blog
                </Link>

                <nav className={styles.nav}>
                    <Link className={styles.navLink} href="/about">About</Link>
                    <Link className={styles.navLink} href="/">Blog</Link>
                    <Link className={styles.navLink} href="/contact">Contact</Link>
                </nav>
            </div>
        </header>
    );
}