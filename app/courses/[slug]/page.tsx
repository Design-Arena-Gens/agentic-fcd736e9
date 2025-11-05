import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./course-page.module.css";
import { courses, instructors } from "@/data/siteData";

type CoursePageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export function generateMetadata({ params }: CoursePageProps): Metadata {
  const course = courses.find((item) => item.slug === params.slug);

  if (!course) {
    return {
      title: "Course not found | Danyar Academy"
    };
  }

  return {
    title: `${course.title} | Danyar Academy`,
    description: course.description,
    alternates: {
      canonical: `/courses/${course.slug}`
    },
    openGraph: {
      title: `${course.title} | Danyar Academy`,
      description: course.description
    }
  };
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = courses.find((item) => item.slug === params.slug);

  if (!course) {
    return (
      <>
        <Header />
        <main className={styles.curriculumSection}>
          <div className={styles.curriculumInner}>
            <h1>Course not found</h1>
            <p>The course you are looking for does not exist. Explore our current offerings below.</p>
            <Link href="/" className="btn btn-primary">
              Back to Home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const instructor = instructors.find((item) => item.id === course.instructorId);

  return (
    <>
      <Header />
      <main>
        <section className={styles.intro} aria-labelledby="course-title">
          <div className={styles.introInner}>
            <div className={styles.introText}>
              <span className="tag">{course.level} Program</span>
              <h1 id="course-title">{course.title}</h1>
              <p>{course.description}</p>
            </div>
            <div className={styles.metaGrid}>
              <div className={styles.metaCard}>
                <span className={styles.metaLabel}>Duration</span>
                <span className={styles.metaValue}>{course.duration}</span>
              </div>
              <div className={styles.metaCard}>
                <span className={styles.metaLabel}>Tuition</span>
                <span className={styles.metaValue}>{course.price}</span>
              </div>
              <div className={styles.metaCard}>
                <span className={styles.metaLabel}>Mentor Access</span>
                <span className={styles.metaValue}>Weekly live sessions</span>
              </div>
              <div className={styles.metaCard}>
                <span className={styles.metaLabel}>Format</span>
                <span className={styles.metaValue}>Remote / Hybrid</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.curriculumSection} aria-labelledby="curriculum-heading">
          <div className={styles.curriculumInner}>
            <div>
              <p className="section-subtitle" id="curriculum-heading">
                Curriculum
              </p>
              <h2 className="section-title">A structured learning journey that compounds results</h2>
              <p className="section-description">
                Progress through curated modules that balance theory, applied labs, and real-world case studies. Graduate
                with a portfolio showcasing measurable outcomes.
              </p>
            </div>
            <div className={styles.curriculumList}>
              {course.curriculum.map((module) => (
                <article key={module.title} className={styles.moduleCard}>
                  <h3>{module.title}</h3>
                  <ul className={styles.lessonList}>
                    {module.lessons.map((lesson) => (
                      <li key={lesson}>{lesson}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {instructor ? (
          <section className={styles.instructorSection} aria-labelledby="instructor-heading">
            <div className={styles.instructorInner}>
              <div className={styles.instructorAvatar}>
                <Image
                  src={instructor.avatar}
                  alt={`Portrait of instructor ${instructor.name}`}
                  fill
                  sizes="(max-width: 768px) 70vw, 320px"
                />
              </div>
              <div className={styles.instructorBio}>
                <p className="section-subtitle" id="instructor-heading">
                  Instructor
                </p>
                <h2>{instructor.name}</h2>
                <p>{instructor.bio}</p>
                <ul className={styles.instructorAchievements}>
                  {instructor.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ) : null}

        <section className={styles.reviewsSection} aria-labelledby="reviews-heading">
          <div className={styles.reviewsInner}>
            <div>
              <p className="section-subtitle" id="reviews-heading">
                Student Reviews
              </p>
              <h2 className="section-title">Proven outcomes from ambitious learners</h2>
            </div>
            <div className={styles.reviewsGrid}>
              {course.reviews.map((review) => (
                <article key={review.name} className={styles.reviewCard}>
                  <div className={styles.rating} aria-label={`${review.rating} out of 5 stars`}>
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </div>
                  <p>{review.comment}</p>
                  <div>
                    <strong>{review.name}</strong>
                    <span>{review.role}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <aside className={styles.ctaBanner} aria-label="Enroll call to action">
          <div>
            <h2>Ready to enroll?</h2>
            <p>Secure your seat today and collaborate with mentors, peers, and hiring partners worldwide.</p>
          </div>
          <div className={styles.ctaActions}>
            <Link href="#contact" className="btn btn-secondary">
              Speak to Admissions
            </Link>
            <Link href="/#featured" className="btn btn-primary">
              Enroll Now
            </Link>
          </div>
        </aside>
      </main>
      <Footer />
    </>
  );
}
