import ContactForm from '../components/ContactForm';
import styles from './contact.module.css';

export const metadata = {
    title: 'Contact',
    description: 'Get in touch for collaborations, questions, or just to say hi!',
};

export default function Contact() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>Get In Touch</h1>

                <div className={styles.intro}>
                    <p className={styles.subtitle}>
                        Have a question, project idea, or just want to connect?
                        Fill out the form below or reach me directly.
                    </p>
                </div>

                <div className={styles.grid}>
                    <section className={styles.formSection}>
                        <h2 className={styles.sectionTitle}>Send a Message</h2>
                        <ContactForm />
                    </section>

                    <aside className={styles.sidebar}>
                        <h2 className={styles.sectionTitle}>Direct Contact</h2>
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

                        <div className={styles.location}>
                            <span className={styles.locationIcon}>📍</span>
                            <span>Prague, Czech Republic</span>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
