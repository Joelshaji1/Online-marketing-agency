export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    category: string;
    readTime: string;
}

const posts: BlogPost[] = [
    {
        slug: "future-of-seo-2024",
        title: "The Future of SEO in 2024: AI and Beyond",
        excerpt: "Discover how Artificial Intelligence is reshaping the search landscape and what it means for your business ranking strategies.",
        date: "Oct 12, 2023",
        category: "SEO",
        readTime: "5 min read",
        content: `
      <p>Search Engine Optimization is undergoing a paradigm shift. With the advent of AI-driven search experiences like Google's SGE (Search Generative Experience), the traditional ten blue links are no longer the only game in town.</p>
      <h2>The Rise of Intent matching</h2>
      <p>Keywords are becoming less important than intent. Search engines now understand the context behind a query better than ever before.</p>
      <h2>Quality Content is King, Queen, and Empire</h2>
      <p>More than ever, E-E-A-T (Experience, Expertise, Authoritativeness, and Trustworthiness) is the gold standard.</p>
    `
    },
    {
        slug: "social-media-trends",
        title: "5 Social Media Trends You Can't Ignore",
        excerpt: "From short-form video dominance to the rise of decentralized platforms, stay ahead of the curve with these key insights.",
        date: "Oct 28, 2023",
        category: "Social Media",
        readTime: "4 min read",
        content: `
      <p>Social media moves fast. If you're still using strategies from last year, you're already behind.</p>
      <h2>Video First</h2>
      <p>TikTok and Reels have proven that short-form video is the most engaging content format.</p>
      <h2>Authenticity Wins</h2>
      <p>Gen Z prefers raw, unfiltered content over highly polished productions.</p>
    `
    },
    {
        slug: "conversion-rate-optimization",
        title: "Mastering Conversion Rate Optimization",
        excerpt: "Traffic is vanity, conversion is sanity. Learn the psychological triggers that turn visitors into loyal paying customers.",
        date: "Nov 05, 2023",
        category: "Growth",
        readTime: "7 min read",
        content: `
      <p>Driving traffic to your site is expensive. Making the most of that traffic is efficient.</p>
      <h2>The 3-Second Rule</h2>
      <p>You have three seconds to capture a visitor's attention before they bounce.</p>
      <h2>Clear CTAs</h2>
      <p>Don't make your users guess what to do next. Tell them.</p>
    `
    }
];

export async function getPosts(): Promise<BlogPost[]> {
    // Simulate network delay
    return new Promise((resolve) => setTimeout(() => resolve(posts), 100));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
    // Simulate network delay
    return new Promise((resolve) => setTimeout(() => resolve(posts.find(p => p.slug === slug)), 100));
}
