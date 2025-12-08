"use client";

import { CheckCircle2 } from "lucide-react";
import styles from "./WhyChooseUs.module.css";

const features = [
    "Agile Development Process",
    "Dedicated Team of Experts",
    "On-Time Delivery",
    "Cost-Effective Solutions",
    "24/7 Support & Maintenance",
    "Transparent Communication"
];

export function WhyChooseUs() {
    return (
        <section className="section">
            <div className="container">
                <div className={styles.wrapper}>
                    <div className={styles.content}>
                        <h2 className={styles.heading}>Why Choose CazBrainGroup?</h2>
                        <p className={styles.description}>
                            We combine innovation, technology, and expertise to deliver exceptional results.
                            Our client-centric approach ensures your vision is realized with precision.
                        </p>

                        <div className={styles.grid}>
                            {features.map((feature, index) => (
                                <div key={index} className={styles.item}>
                                    <CheckCircle2 className={styles.icon} size={24} />
                                    <span className={styles.text}>{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.imageWrapper}>
                        {/* Placeholder for Why Choose Us Image */}
                        <div className={styles.placeholderImage}></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
