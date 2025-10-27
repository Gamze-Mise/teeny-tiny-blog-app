import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.errorCode}>404</div>
                <h1 className={styles.title}>Blog Not Found</h1>
                <p className={styles.description}>
                    Oops! The blog you're looking for doesn't exist or has been removed.
                </p>
                <div className={styles.actions}>
                    <Link href="/" className={styles.primaryButton}>
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}