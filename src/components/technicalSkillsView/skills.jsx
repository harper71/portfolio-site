import skillsData from "./data/skillsData.js";

export default function SkillsContent() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {skillsData.map(({ category, skills }) => (
        <div key={category} className="card p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-panel-hover">
          <h3 className="mb-5 font-semibold text-fg">{category}</h3>
          <ul className="space-y-3">
            {skills.map(({ name, experience, icon: Icon }) => (
              <li key={name} className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-3 text-fg/90">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/90 p-1.5">
                    {Icon && <Icon size={20} />}
                  </span>
                  {name}
                </span>
                <span className="shrink-0 text-sm">{experience}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
