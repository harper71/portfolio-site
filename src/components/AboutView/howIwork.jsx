import collaborateLogo from "./assets/collaborate-svgrepo-com.svg";
import codeLogo from "./assets/code-2-svgrepo-com.svg";
import ideaLogo from "./assets/idea-bulb-glow-svgrepo-com.svg";
import performanceLogo from "./assets/tracker-control-svgrepo-com.svg";

const howIWork = [
  {
    name: "Clean code",
    desc: "Building scalable, long-lasting software designed to scale",
    logo: codeLogo,
  },
  {
    name: "Innovation",
    desc: "Staying ahead of technology trends and implementing cutting-edge solutions",
    logo: ideaLogo,
  },
  {
    name: "Collaboration",
    desc: "Working effectively with cross-functional teams to deliver exceptional results",
    logo: collaborateLogo,
  },
  {
    name: "Performance",
    desc: "Optimizing applications for speed, accessibility, and user experience",
    logo: performanceLogo,
  },
];

export default function HowIWork() {
  return (
    <div className="">
      <h3 className="mb-5 text-2xl font-semibold text-fg">How I work</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {howIWork.map(({ name, desc, logo }) => (
          <div key={name} className="card p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-panel-hover">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-sky-400 to-brand-strong p-2">
                <img src={logo} alt="" className="size-full" />
              </span>
              <h4 className="font-semibold text-fg">{name}</h4>
            </div>
            <p className="mt-3 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
