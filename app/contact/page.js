import styles from './contact.module.css';

export const metadata = {
    title: 'Contact | Teeny Tiny Blog App',
    description: 'Get in touch with me for collaborations, questions, or just to say hi!',
};

export default function Contact() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Get In Touch</h1>

                <div className={styles.intro}>
                    <p className={styles.subtitle}>
                        Feel free to reach out if you want to connect or have any questions.
                    </p>
                </div>

                <div className={styles.contactInfo}>
                    <div className={styles.methods}>
                        <div className={styles.method}>
                            <span className={styles.methodIcon}>📧</span>
                            <div>
                                <h4>Email</h4>
                                <a href="mailto:gamzegm8@gmail.com" className={styles.link}>
                                    gamzegm8@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className={styles.method}>
                            <span className={styles.methodIcon}>💼</span>
                            <div>
                                <h4>LinkedIn</h4>
                                <a
                                    href="https://www.linkedin.com/in/gamze-mise/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.link}
                                >
                                    linkedin.com/in/gamze-mise
                                </a>
                            </div>
                        </div>

                        <div className={styles.method}>
                            <span className={styles.methodIcon}>🐙</span>
                            <div>
                                <h4>GitHub</h4>
                                <a
                                    href="https://github.com/Gamze-Mise"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.link}
                                >
                                    github.com/Gamze-Mise
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.footer}>
                    <div className={styles.location}>
                        <span className={styles.locationIcon}>📍</span>
                        <span>Prague, Czech Republic</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
