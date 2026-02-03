import Link from "next/link";
import { getPostBySlug, getPosts } from "@/lib/blog";
import styles from "../blog.module.css";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
    const posts = await getPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const post = await getPostBySlug(params.slug);
    if (!post) return { title: "Post Not Found" };

    return {
        title: `${post.title} | Marketing Agency`,
        description: post.excerpt,
    };
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
    const post = await getPostBySlug(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <article className="container">
            <div className={styles.postHeader}>
                <Link href="/blog" className={styles.backLink}>← Back to Blog</Link>
                <span className={styles.postMeta}>{post.date} • {post.readTime}</span>
                <h1 className={styles.title} style={{ fontSize: '3rem' }}>{post.title}</h1>
            </div>

            <div
                className={styles.postContent}
                dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div style={{ textAlign: 'center', margin: '4rem 0' }}>
                <Link href="/blog" className="btn btn-outline">Read More Articles</Link>
            </div>
        </article>
    );
}
