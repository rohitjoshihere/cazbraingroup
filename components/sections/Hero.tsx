"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./Hero.module.css";

export function Hero() {
    return (
        <section className={styles.hero}>
            <div className="container">
                <div className={styles.content}>
                    <motion.div
                        className={styles.textContent}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className={styles.title}>
                            Transforming Ideas into <span className={styles.highlight}>Digital Reality</span>
                        </h1>
                        <p className={styles.subtitle}>
                            We are a top-rated mobile app development company that helps startups and enterprises build scalable and robust digital solutions.
                        </p>
                        <div className={styles.ctaGroup}>
                            <Link href="/contact" className="btn btn-primary">
                                Let's Talk
                            </Link>
                            <Link href="/work" className={styles.secondaryBtn}>
                                View Our Work
                            </Link>
                        </div>

                        <div className={styles.stats}>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>100+</span>
                                <span className={styles.statLabel}>Projects Delivered</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>50+</span>
                                <span className={styles.statLabel}>Experts</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>98%</span>
                                <span className={styles.statLabel}>Client Retention</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className={styles.imageWrapper}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        {/* Placeholder for Hero Image */}
                        <div className={styles.placeholderImage}>
                            <div className={styles.blob}></div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
