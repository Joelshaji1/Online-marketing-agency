"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
            <div className="container">
                <div className={styles.navContent}>
                    <Link href="/" className={styles.logo}>
                        Agency<span>.</span>
                    </Link>
                    <div className={styles.links}>
                        <Link
                            href="/"
                            className={`${styles.link} ${pathname === "/" ? styles.active : ""}`}
                        >
                            Home
                        </Link>
                        <Link
                            href="/blog"
                            className={`${styles.link} ${pathname.startsWith("/blog") ? styles.active : ""
                                }`}
                        >
                            Blog
                        </Link>
                        <Link href="#services" className={styles.link}>
                            Services
                        </Link>
                        <Link href="#contact" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                            Get Started
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
