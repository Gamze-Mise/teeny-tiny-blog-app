import styles from "./styles.module.css";

export default function Loading() {
    return (
        <div className={styles.spinnerWrapper}>
            <div className={styles.spinner}>
                {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i}></div>
                ))}
            </div>
        </div>
    );
}