import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/siteData";

export const metadata = {
  title: "Blog | Danyar Academy",
  description:
    "Insights from Danyar Academy on artificial intelligence, software engineering, and data science trends shaping the industry."
};

export default function BlogIndexPage() {
  return (
    <>
      <Header />
      <main className="section">
        <div className="container">
          <p className="section-subtitle">Insights &amp; News</p>
          <h1 className="section-title">Danyar Academy Blog</h1>
          <p className="section-description">
            Explore thought leadership, how-to guides, and success stories from our instructors, alumni, and industry
            partners.
          </p>
          <div className="grid" style={{ gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            {blogPosts.map((post) => (
              <article
                key={post.id}
                style={{
                  background: "#ffffff",
                  borderRadius: "1.5rem",
                  padding: "2rem",
                  boxShadow: "var(--shadow-md)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem"
                }}
              >
                <p style={{ margin: 0, fontWeight: 600, color: "var(--color-muted)" }}>
                  {post.date} · {post.readTime}
                </p>
                <h2 style={{ margin: 0, fontSize: "1.4rem", color: "var(--color-dark)" }}>{post.title}</h2>
                <p style={{ margin: 0, color: "var(--color-muted)" }}>{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} style={{ fontWeight: 600, color: "var(--color-primary)" }}>
                  Read more &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
