import Link from "next/link";
import styles from "./BlogPreview.module.css";
import { blogPosts } from "@/data/siteData";

export default function BlogPreview() {
  return (
    <section id="blog" className="section" aria-labelledby="blog-heading">
      <div className="container">
        <p className="section-subtitle">Insights &amp; News</p>
        <h2 className="section-title" id="blog-heading">
          Stay ahead with our industry intelligence
        </h2>
        <p className="section-description">
          Explore actionable articles on AI, engineering culture, and data strategy, crafted by our instructional team
          and guest experts.
        </p>
        <div className={styles.grid}>
          {blogPosts.map((post) => (
            <article key={post.id} className={styles.card}>
              <p className={styles.meta}>
                <span>{post.date}</span>
                <span role="separator" aria-hidden="true">
                  ·
                </span>
                <span>{post.readTime}</span>
              </p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className={styles.link}>
                Read the article &rarr;
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
