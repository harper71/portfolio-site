import SectionHeading from "../ui/SectionHeading";
import SkillsContent from "./skills";

export default function Skills() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <SectionHeading
        title="Skills"
        intro="Languages, frameworks, and infrastructure I reach for, with roughly how long I've been using each."
      />
      <div className="mt-14">
        <SkillsContent />
      </div>
    </div>
  );
}
