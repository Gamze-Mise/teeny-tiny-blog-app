import Link from "next/link";
import styles from "./styles.module.css";

const SOCIAL_LINKS = [
  {
    href: "https://github.com/Gamze-Mise",
    label: "GitHub",
    icon: "GH",
  },
  {
    href: "https://www.linkedin.com/in/gamze-mise/",
    label: "LinkedIn",
    icon: "IN",
  },
  {
    href: "mailto:gamzegm8@gmail.com",
    label: "Email",
    icon: "@",
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.brandLink}>
              Teeny Tiny Blog
            </Link>
            <p className={styles.tagline}>
              Stories, ideas, and inspiration — one article at a time.
            </p>
          </div>

          <div className={styles.links}>
            <Link href="/" className={styles.footerLink}>Blog</Link>
            <Link href="/about" className={styles.footerLink}>About</Link>
            <Link href="/contact" className={styles.footerLink}>Contact</Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.social}>
            {SOCIAL_LINKS.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className={styles.socialLink}
                aria-label={label}
              >
                {icon}
              </a>
            ))}
          </div>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Teeny Tiny Blog App. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
