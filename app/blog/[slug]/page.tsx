import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/siteData";

type BlogPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogPageProps): Metadata {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) {
    return {
      title: "Article not found | Danyar Academy"
    };
  }

  return {
    title: `${post.title} | Danyar Academy Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`
    }
  };
}

export default function BlogPostPage({ params }: BlogPageProps) {
  const post = blogPosts.find((item) => item.slug === params.slug);

  if (!post) {
    return (
      <>
        <Header />
        <main className="section">
          <div className="container" style={{ textAlign: "center" }}>
            <h1>Article not found</h1>
            <p>The blog post you are looking for may have been moved.</p>
            <Link href="/blog" className="btn btn-primary">
              Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="section">
        <article className="container" style={{ maxWidth: "760px" }}>
          <p className="section-subtitle">
            {post.date} · {post.readTime}
          </p>
          <h1 className="section-title" style={{ textAlign: "left" }}>
            {post.title}
          </h1>
          <p style={{ color: "var(--color-muted)", fontSize: "1.1rem" }}>{post.excerpt}</p>
          <div
            style={{
              display: "grid",
              gap: "1.5rem",
              marginTop: "3rem",
              color: "var(--color-dark)",
              lineHeight: 1.8,
              fontSize: "1.05rem"
            }}
          >
            <p>
              At Danyar Academy, we partner with forward-thinking organizations to identify the technologies and
              methodologies revolutionizing digital products. Our curriculum evolves alongside these insights, allowing
              learners to adopt modern patterns and ship impact faster.
            </p>
            <p>
              We believe meaningful innovation happens when multidisciplinary teams adopt data-informed decision making,
              experiment rapidly, and cultivate continuous learning habits. Each cohort collaborates on projects that
              simulate these conditions, blending strategy with hands-on execution.
            </p>
            <p>
              Stay tuned for in-depth playbooks, expert interviews, and frameworks that have helped thousands of
              professionals and organizations scale their capabilities in AI, engineering, and analytics.
            </p>
          </div>
          <div style={{ marginTop: "3rem" }}>
            <Link href="/blog" className="btn btn-secondary">
              Explore More Articles
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
