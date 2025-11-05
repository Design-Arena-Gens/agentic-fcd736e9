import Link from "next/link";
import Image from "next/image";
import styles from "./FeaturedCourses.module.css";
import { courses, instructors } from "@/data/siteData";

const featuredCourseIds = ["ai-mastery", "frontend-next", "data-science-pro"];

export default function FeaturedCourses() {
  const featuredCourses = courses.filter((course) => featuredCourseIds.includes(course.id));

  return (
    <section id="featured" className="section" aria-labelledby="featured-courses-heading">
      <div className="container">
        <p className="section-subtitle">Featured Courses</p>
        <h2 className="section-title" id="featured-courses-heading">
          High-impact programs to sharpen your competitive edge
        </h2>
        <p className="section-description">
          Each featured course provides immersive mentorship, a curated curriculum, and real-world projects to help you
          deliver tangible business value.
        </p>
        <div className={styles.grid}>
          {featuredCourses.map((course) => {
            const instructor = instructors.find((ins) => ins.id === course.instructorId);
            return (
              <article key={course.id} className={styles.card}>
                <div className={styles.header}>
                  <span className="pill">{course.level}</span>
                  <span className={styles.duration}>{course.duration}</span>
                </div>
                <h3>{course.title}</h3>
                <p className={styles.description}>{course.description}</p>
                <ul className={styles.highlights}>
                  {course.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                {instructor ? (
                  <div className={styles.instructor}>
                    <div className={styles.avatar}>
                      <Image
                        src={instructor.avatar}
                        alt={"Portrait of " + instructor.name}
                        fill
                        sizes="54px"
                      />
                    </div>
                    <div>
                      <p className={styles.instructorName}>{instructor.name}</p>
                      <p className={styles.instructorTitle}>{instructor.title}</p>
                    </div>
                  </div>
                ) : null}
                <div className={styles.footer}>
                  <div className={styles.price}>
                    <span>Tuition</span>
                    <strong>{course.price}</strong>
                  </div>
                  <Link href={`/courses/${course.slug}`} className="btn btn-primary">
                    Enroll Now
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
