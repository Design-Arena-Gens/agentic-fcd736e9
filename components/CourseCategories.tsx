import Image from "next/image";
import Link from "next/link";
import styles from "./CourseCategories.module.css";
import { categories } from "@/data/siteData";

export default function CourseCategories() {
  return (
    <section id="courses" className="section" aria-labelledby="course-categories-heading">
      <div className="container">
        <p className="section-subtitle">Course Categories</p>
        <h2 className="section-title" id="course-categories-heading">
          Specialized tracks to accelerate your growth
        </h2>
        <p className="section-description">
          Choose focused pathways across AI, web development, and data science. Each track blends theory with
          application to build portfolio-ready outcomes.
        </p>
        <div className={styles.grid}>
          {categories.map((category) => (
            <article key={category.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={category.image}
                  alt={`${category.title} illustration`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 360px"
                />
              </div>
              <div className={styles.content}>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <Link href="#featured" className={styles.link}>
                  Explore programs &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
