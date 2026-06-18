import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import { About, Skills, ExperienceSection, EducationSection } from "@/components/sections/Content";
import Contact from "@/components/sections/Contact";
import { useRole } from "@/hooks/useRole";
import { CONTACT } from "@/content/profile";

export default function App() {
  const { role, setRole } = useRole();

  return (
    <>
      <Nav />
      <main>
        <Hero role={role} onRole={setRole} />
        <Work role={role} />
        <About />
        <Skills role={role} />
        <ExperienceSection role={role} />
        <EducationSection />
        <Contact />
      </main>
      <footer className="border-t border-border/50 py-10">
        <div className="container-x flex flex-col items-center justify-between gap-3 text-sm text-ink-faint md:flex-row">
          <p>© {new Date().getFullYear()} Harish Radhakrishnan</p>
          <div className="flex gap-5">
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">GitHub</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent">LinkedIn</a>
            <a href={`mailto:${CONTACT.email}`} className="hover:text-accent">Email</a>
          </div>
        </div>
      </footer>
    </>
  );
}
