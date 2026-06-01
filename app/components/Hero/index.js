import Link from 'next/link';
import styles from './hero.module.css';

export default function Hero({ postCount }) {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Welcome to</p>
        <h1 className={styles.title}>Teeny Tiny Blog</h1>
        <p className={styles.subtitle}>
          Curated stories and ideas — {postCount}+ articles to explore.
          Discover something new every day.
        </p>
      </div>
    </section>
  );
}
