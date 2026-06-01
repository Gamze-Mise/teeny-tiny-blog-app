"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { calculateReadingTime, truncateText, getImageUrl } from '@/lib/utils';
import styles from './blog.card.module.css';

export default function BlogCard({ title, body, id, tags = [] }) {
    const [imageError, setImageError] = useState(false);
    const readingTime = calculateReadingTime(body);
    const excerpt = truncateText(body, 140);

    return (
        <article className={styles.card}>
            <Link href={`/${id}`} className={styles.cardLink}>
                <div className={styles.cardImage}>
                    {imageError ? (
                        <div className={styles.fallbackImage}>
                            <span>Blog {id}</span>
                        </div>
                    ) : (
                        <Image
                            src={getImageUrl(id, 200, 200)}
                            alt={title}
                            width={120}
                            height={120}
                            onError={() => setImageError(true)}
                            loading="lazy"
                            className={styles.image}
                        />
                    )}
                </div>
                <div className={styles.cardBody}>
                    <div className={styles.meta}>
                        <span className={styles.readingTime}>{readingTime}</span>
                    </div>
                    <h2 className={styles.title}>{title}</h2>
                    <p className={styles.excerpt}>{excerpt}</p>
                    {tags.length > 0 && (
                        <div className={styles.tags}>
                            {tags.slice(0, 3).map((tag) => (
                                <span key={tag} className={styles.tag}>{tag}</span>
                            ))}
                        </div>
                    )}
                </div>
            </Link>
        </article>
    );
}
