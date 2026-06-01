import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/api";
import { calculateReadingTime, getImageUrl } from "@/lib/utils";
import styles from "./blog.module.css";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const blog = await getPost(id);

  if (!blog) {
    return { title: "Blog Not Found" };
  }

  const description = blog.body?.slice(0, 160) ?? "";

  return {
    title: blog.title,
    description,
    openGraph: {
      title: blog.title,
      description,
      type: "article",
      images: [{ url: getImageUrl(id, 1200, 630) }],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description,
    },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const blog = await getPost(id);

  if (!blog) {
    notFound();
  }

  const { title, body, tags = [], reactions = {} } = blog;
  const readingTime = calculateReadingTime(body);
  const totalReactions = Object.values(reactions).reduce((sum, n) => sum + n, 0);

  return (
    <article className={styles.blogContainer}>
      <Link href="/" className={styles.backLink}>
        ← Back to all articles
      </Link>

      <header className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.readingTime}>{readingTime}</span>
          {totalReactions > 0 && (
            <span className={styles.reactions}>{totalReactions} reactions</span>
          )}
        </div>
        <h1 className={styles.title}>{title}</h1>
        {tags.length > 0 && (
          <div className={styles.tags}>
            {tags.map((tag) => (
              <span key={tag} className={styles.tag}>{tag}</span>
            ))}
          </div>
        )}
      </header>

      <div className={styles.cardImage}>
        <Image
          src={getImageUrl(id, 960, 400)}
          alt={title}
          fill
          priority
          sizes="(max-width: 960px) 100vw, 960px"
          className={styles.heroImage}
        />
      </div>

      <div className={styles.body}>
        {body.split("\n").map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <footer className={styles.footer}>
        <Link href="/" className={styles.backButton}>
          ← More articles
        </Link>
      </footer>
    </article>
  );
}
