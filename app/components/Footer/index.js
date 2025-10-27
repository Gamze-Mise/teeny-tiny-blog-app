import styles from "./styles.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <p className={styles.text}>
                    Made with ❤️ for teeny tiny blogs
                </p>
                <p className={styles.year}>
                    © {new Date().getFullYear()} Teeny Tiny Blog App
                </p>
            </div>
        </footer>
    );
}