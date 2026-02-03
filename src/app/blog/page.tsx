import Link from "next/link";
import { getPosts } from "@/lib/blog";
import styles from "./blog.module.css";

export const metadata = {
    title: "Insights & News | Marketing Agency",
    description: "Latest trends and strategies in digital marketing.",
};

export default async function BlogPage() {
    const posts = await getPosts();

    return (
        <div className="container">
            <div className={styles.header}>
                <h1 className={styles.title}>Latest Insights</h1>
                <p className={styles.intro}>
                    Expert analysis, tips, and strategies to keep you ahead in the digital landscape.
                </p>
            </div>

            <div className={styles.grid}>
                {posts.map((post) => (
                    <Link href={`/blog/${post.slug}`} key={post.slug} className={styles.card}>
                        <div className={styles.cardBody}>
                            <div className={styles.meta}>
                                <span>{post.category}</span>
                                <span>{post.readTime}</span>
                            </div>
                            <h2 className={styles.cardTitle}>{post.title}</h2>
                            <p className={styles.excerpt}>{post.excerpt}</p>
                            <div className={styles.readMore}>Read Article</div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
