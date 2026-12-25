import NavBar from "./firstView/navBar";
import ProfilePage from "./firstView/profilePage";
import AboutPage from "./AboutView/aboutPage";
import Skills from "./technicalSkillsView/skillsPage";
import ProjectsPage from "./projects/projectsPage";
import ContactPage from "./contactsView/contactPage";
import Footer from "./ui/Footer";

const sectionClass = "scroll-mt-16 border-t border-line py-20 sm:py-28";

export default function MainPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <NavBar />
      <main id="main">
        <section id="home">
          <ProfilePage />
        </section>
        <section id="about" className={sectionClass}>
          <AboutPage />
        </section>
        <section id="skills" className={sectionClass}>
          <Skills />
        </section>
        <section id="projects" className={sectionClass}>
          <ProjectsPage />
        </section>
        <section id="contact" className={sectionClass}>
          <ContactPage />
        </section>
      </main>
      <Footer />
    </>
  );
}
