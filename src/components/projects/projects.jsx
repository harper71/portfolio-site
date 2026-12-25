import { projects } from "./data/projectsData.js";
import { ArrowUpRightIcon } from "../ui/Icons";

export default function Projects() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <a
          key={project.id}
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="group card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-panel-hover"
        >
          <div className="aspect-video overflow-hidden border-b border-line bg-ink">
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              width="1200"
              height="645"
              loading="lazy"
              decoding="async"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span>{project.category}</span>
              {project.label && (
                <span className="rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 text-xs font-medium capitalize text-brand">
                  {project.label.toLowerCase()}
                </span>
              )}
            </div>

            <h3 className="mt-3 text-xl font-semibold text-fg">
              {project.title}
            </h3>
            <p className="text-sm text-brand">{project.subtitle}</p>
            <p className="mt-3 text-sm leading-relaxed">
              {project.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-md border border-line bg-ink px-2.5 py-1 text-xs text-muted"
                >
                  {tool}
                </li>
              ))}
            </ul>

            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-fg">
              View code
              <ArrowUpRightIcon
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
