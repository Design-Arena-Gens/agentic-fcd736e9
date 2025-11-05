import Image from "next/image";
import styles from "./Instructors.module.css";
import { instructors } from "@/data/siteData";

export default function Instructors() {
  return (
    <section id="instructors" className="section" aria-labelledby="instructors-heading">
      <div className="container">
        <p className="section-subtitle">Expert Mentors</p>
        <h2 className="section-title" id="instructors-heading">
          Learn from globally recognized leaders
        </h2>
        <p className="section-description">
          Danyar Academy&apos;s instructors are practitioners who ship real products, lead high-performing teams, and
          publish widely cited research.
        </p>
        <div className={styles.grid}>
          {instructors.map((instructor) => (
            <article key={instructor.id} className={styles.card}>
              <div className={styles.avatar}>
                <Image
                  src={instructor.avatar}
                  alt={`Portrait of ${instructor.name}`}
                  fill
                  sizes="(max-width: 768px) 160px, 220px"
                />
              </div>
              <div className={styles.content}>
                <h3>{instructor.name}</h3>
                <p className={styles.title}>{instructor.title}</p>
                <p className={styles.bio}>{instructor.bio}</p>
                <ul className={styles.achievements}>
                  {instructor.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className={styles.socials} aria-label={`${instructor.name} social links`}>
                  {instructor.socials.map((social) => (
                    <a key={social.platform} href={social.url} target="_blank" rel="noreferrer">
                      <span className="sr-only">{`${instructor.name} on ${social.platform}`}</span>
                      {social.platform}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
