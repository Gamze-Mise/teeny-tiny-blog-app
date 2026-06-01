import styles from './search.module.css';

export default function SearchBar({ defaultValue = '' }) {
  return (
    <form className={styles.form} action="/" method="GET" role="search">
      <label htmlFor="search" className={styles.srOnly}>
        Search articles
      </label>
      <input
        id="search"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="Search articles…"
        className={styles.input}
        aria-label="Search articles"
      />
      <button type="submit" className={styles.button}>
        Search
      </button>
    </form>
  );
}
