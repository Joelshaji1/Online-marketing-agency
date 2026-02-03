import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.column}>
                        <Link href="/" className="logo" style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-outfit)' }}>
                            Agency<span style={{ color: 'hsl(var(--primary))' }}>.</span>
                        </Link>
                        <p className={styles.brandDesc}>
                            Elevating brands through strategic digital marketing, SEO, and cutting-edge web design.
                        </p>
                    </div>

                    <div className={styles.column}>
                        <h4>Services</h4>
                        <ul>
                            <li><Link href="#">SEO Optimization</Link></li>
                            <li><Link href="#">Social Media</Link></li>
                            <li><Link href="#">Content Strategy</Link></li>
                            <li><Link href="#">Web Development</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h4>Company</h4>
                        <ul>
                            <li><Link href="#">About Us</Link></li>
                            <li><Link href="/blog">Our Blog</Link></li>
                            <li><Link href="#">Careers</Link></li>
                            <li><Link href="#">Contact</Link></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h4>Connect</h4>
                        <ul>
                            <li><Link href="#">Twitter</Link></li>
                            <li><Link href="#">LinkedIn</Link></li>
                            <li><Link href="#">Instagram</Link></li>
                            <li><Link href="#">Dribbble</Link></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.copy}>
                    © {new Date().getFullYear()} Agency Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
