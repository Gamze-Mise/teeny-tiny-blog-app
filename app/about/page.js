import styles from './about.module.css';

export const metadata = {
    title: 'About | Teeny Tiny Blog App',
    description: 'Learn about the developer behind this teeny tiny blog application.',
};

export default function About() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>About This Blog</h1>

                <div className={styles.intro}>
                    <p className={styles.highlight}>
                        👋 Hi! I'm a fullstack developer who enjoys building things.
                    </p>
                </div>

                <section className={styles.section}>
                    <h2>Why This Exists</h2>
                    <p>
                        Most of my work lives in private repositories, so I created this little
                        blog to share some public code. It's a simple Next.js 16 application
                        showcasing modern web development.
                    </p>
                    <p>Built in about 2 days as a quick project.</p>
                </section>

                <section className={styles.section}>
                    <h2>About Me</h2>
                    <p>
                        I'm based in Prague and work as a fullstack developer. My background
                        includes four years as a psychological counselor before transitioning
                        to software development.
                    </p>
                    <p>
                        I work with PHP, JavaScript, React, Next.js, Node.js, Express.js,
                        and MySQL. I enjoy creating clean, user-friendly applications.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>Data Sources</h2>
                    <p>
                        Since this is a demo application, I'm using dummy data from external APIs
                        to showcase the functionality:
                    </p>
                    <ul className={styles.dataList}>
                        <li>
                            <strong>Blog Posts:</strong> <a href="https://dummyjson.com" target="_blank" rel="noopener noreferrer">DummyJSON API</a> -
                            Provides fake blog post data with titles and content
                        </li>
                        <li>
                            <strong>Images:</strong> <a href="https://picsum.photos" target="_blank" rel="noopener noreferrer">Lorem Picsum</a> -
                            Random placeholder images (with fallback for failed loads)
                        </li>
                    </ul>
                    <p>
                        This approach demonstrates how to integrate with external APIs and handle
                        potential data loading issues gracefully.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>Connect</h2>
                    <div className={styles.links}>
                        <a
                            href="https://github.com/Gamze-Mise"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.link}
                        >
                            GitHub Profile
                        </a>
                        <span className={styles.location}>📍 Prague, Czech Republic</span>
                    </div>
                </section>
            </div>
        </div>
    );
}