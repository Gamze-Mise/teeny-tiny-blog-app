"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './blog.card.module.css';

export default function BlogCard({ title, body, id }) {
    const [imageError, setImageError] = useState(false);

    return (
        <Link href={`/${id}`} className={styles.card}>
            <div className={styles.cardImage}>
                {imageError ? (
                    <div className={styles.fallbackImage}>
                        <span>Blog {id}</span>
                    </div>
                ) : (
                    <Image
                        src={`https://picsum.photos/96/100?random=${id}`}
                        alt={title}
                        width={96}
                        height={100}
                        onError={() => setImageError(true)}
                        loading="lazy"
                    />
                )}
            </div>
            <div className={styles.cardBody}>
                <h3>{title}</h3>
                <p>{body}</p>
            </div>
        </Link>
    );
}