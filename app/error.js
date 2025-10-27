"use client";

import Link from "next/link";
import styles from "./error.module.css";

export default function Error({ error, reset }) {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.errorIcon}>⚠️</div>
                <h1 className={styles.title}>Oops! Something Went Wrong</h1>
                <div className={styles.errorBox}>
                    <p className={styles.errorMessage}>
                        {error.message || "An unexpected error occurred"}
                    </p>
                </div>
                <p className={styles.description}>
                    Don't worry, it's not your fault. The blog might be temporarily unavailable.
                </p>
                <div className={styles.actions}>
                    <button onClick={reset} className={styles.primaryButton}>
                        Try Again
                    </button>
                    <Link href="/" className={styles.secondaryButton}>
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}