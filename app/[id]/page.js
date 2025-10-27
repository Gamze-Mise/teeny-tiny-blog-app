import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "./blog.module.css";

async function getBlog(id) {
    try {
        const response = await fetch(`https://dummyjson.com/posts/${id}`, {
            cache: 'no-store'
        });

        if (!response.ok) {
            return null;
        }

        return await response.json();
    } catch (error) {
        return null;
    }
}

export default async function Page({ params }) {
    const resolvedParams = await params;
    const blog = await getBlog(resolvedParams.id);

    if (!blog || !blog.title) {
        notFound();
    }

    const { id, title, body } = blog;

    return (
        <div className={styles.blogContainer}>
            <div className={styles.cardImage}>
                <Image
                    src={`https://picsum.photos/960/400?random=${id}`}
                    alt={title}
                    fill
                    loading="lazy"
                />
            </div>
            <h1 className={styles.title}>{title}</h1>
            <p>{body}</p>
        </div>
    );
}