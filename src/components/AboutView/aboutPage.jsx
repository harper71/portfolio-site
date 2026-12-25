import SectionHeading from "../ui/SectionHeading";
import HowIWork from "./howIwork";

const stats = [
  { value: "3+", label: "Projects completed" },
  { value: "2+", label: "Years of experience" },
  { value: "15+", label: "Technologies used" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <SectionHeading
        title="About me"
        intro="Building meaningful, high-value solutions that solve real-world challenges."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="mb-5 text-2xl font-semibold text-fg">My journey</h3>
          <div className="max-w-prose space-y-5 leading-relaxed">
            <p>
              I'm a full-stack developer in Port Harcourt with a B.Tech in
              Agricultural and Environmental Engineering and an ALX Software
              Engineering certification. My real training ground has been
              NikkybellCafe, a café business I manage where I built and
              maintain the entire tech stack myself: a
              Node.js/Express/MongoDB/React app deployed via Docker Swarm,
              secured with JWT and role-based access, with automated reporting
              delivered straight to WhatsApp.
            </p>
            <p>
              More recently, I completed a Cloud &amp; DevOps Bootcamp
              capstone: a zero-downtime, blue-green deployment pipeline on
              Azure using Docker and GitHub Actions. I've also built projects
              like MerchFlow, a Django REST Framework e-commerce API, and a
              React/Vite fitness tracker.
            </p>
            <p>
              I learn best by building things that have to actually work: a
              live business, a real pipeline, real users. When I'm not coding,
              I'm usually still building: exploring new tools, writing things
              up, or improving what I've already shipped.
            </p>
          </div>
        </div>
        <HowIWork />
      </div>

      <dl className="mt-16 grid gap-4 sm:grid-cols-3">
        {stats.map(({ value, label }) => (
          <div key={label} className="card flex flex-col items-center px-6 py-7 text-center transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-panel-hover">
            <dt className="order-2 mt-1 text-sm">{label}</dt>
            <dd className="text-4xl font-semibold text-brand">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
