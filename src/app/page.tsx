import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className="container">
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Scale your brand with <span className="gradient-text">Impact</span>
          </h1>
          <p className={styles.subtitle}>
            We build digital experiences that convert. From SEO to Social Media,
            we engineer growth for modern businesses.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link href="#contact" className="btn btn-primary">
              Start Your Journey
            </Link>
            <Link href="#work" className="btn btn-outline">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Our Expertise</h2>
          <p style={{ color: 'hsl(var(--muted-foreground))' }}>Comprehensive solutions for digital dominance.</p>
        </div>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.cardIcon}>🚀</div>
            <h3>SEO Optimization</h3>
            <p style={{ marginTop: '1rem', color: 'hsl(var(--muted-foreground))' }}>
              Rank higher and drive organic traffic with our data-driven SEO strategies that outsmart the competition.
            </p>
          </div>
          <div className={styles.card}>
            <div className={styles.cardIcon}>💎</div>
            <h3>Brand Identity</h3>
            <p style={{ marginTop: '1rem', color: 'hsl(var(--muted-foreground))' }}>
              Craft a memorable brand presence that resonates with your audience and builds lasting loyalty.
            </p>
          </div>
          <div className={styles.card}>
            <div className={styles.cardIcon}>⚡</div>
            <h3>Social Growth</h3>
            <p style={{ marginTop: '1rem', color: 'hsl(var(--muted-foreground))' }}>
              Engage communities and amplify your voice across all major social platforms with viral content.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Client Stories</h2>
        </div>
        <div className={styles.grid}>
          <div className={styles.card}>
            <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              "They completely transformed our online presence. Our leads increased by 200% in just 3 months."
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', background: '#333', borderRadius: '50%' }}></div>
              <div>
                <h5 style={{ margin: 0 }}>Alex Morgan</h5>
                <small style={{ color: 'hsl(var(--primary))' }}>CEO, TechFlow</small>
              </div>
            </div>
          </div>
          <div className={styles.card}>
            <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              "The design team is world-class. They understood our vision perfectly and executed it flawlessly."
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', background: '#333', borderRadius: '50%' }}></div>
              <div>
                <h5 style={{ margin: 0 }}>Sarah Lin</h5>
                <small style={{ color: 'hsl(var(--primary))' }}>Founder, Bloom</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Ready to elevate your business?</h2>
        <p style={{ color: 'hsl(var(--muted-foreground))', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
          Join hundreds of successful brands that trust us with their digital growth.
        </p>
        <Link href="#contact" className="btn btn-primary">
          Get a Free Consultation
        </Link>
      </section>
    </div>
  );
}
