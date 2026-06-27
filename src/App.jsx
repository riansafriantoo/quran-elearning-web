import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import Hero from "./components/sections/Hero.jsx";
import Features from "./components/sections/Features.jsx";
import CourseList from "./components/sections/CourseList.jsx";
import Testimonials from "./components/sections/Testimonials.jsx";
import NewsletterForm from "./components/sections/NewsletterForm.jsx";
import ContactForm from "./components/sections/ContactForm.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <CourseList />
        <Testimonials />
        <NewsletterForm />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
