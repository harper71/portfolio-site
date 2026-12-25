import SectionHeading from "../ui/SectionHeading";
import Projects from "./projects";

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <SectionHeading
        title="Projects"
        intro="Research prototypes, open-source runtimes, and full-stack products, most of them built to answer a question I couldn't stop thinking about."
      />
      <div className="mt-14">
        <Projects />
      </div>
    </div>
  );
}
