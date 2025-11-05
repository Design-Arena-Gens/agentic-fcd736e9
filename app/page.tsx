import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CourseCategories from "@/components/CourseCategories";
import FeaturedCourses from "@/components/FeaturedCourses";
import Testimonials from "@/components/Testimonials";
import Instructors from "@/components/Instructors";
import BlogPreview from "@/components/BlogPreview";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CourseCategories />
        <FeaturedCourses />
        <Testimonials />
        <Instructors />
        <BlogPreview />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
