import heroBg from "../assets-shared/hero-bg.webp";
import profilePic from "./assets/profile.webp";
import { site } from "../../data/siteConfig";
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from "../ui/Icons";

const socials = [
  {
    href: site.github,
    label: "GitHub profile",
    Icon: GithubIcon,
    external: true,
  },
  {
    href: site.linkedin,
    label: "LinkedIn profile",
    Icon: LinkedinIcon,
    external: true,
  },
  { href: `mailto:${site.email}`, label: "Email me", Icon: MailIcon },
];

export default function ProfilePage() {
  return (
    <div className="relative isolate overflow-hidden">
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-transparent to-ink" />

      <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-6 pb-20 pt-32 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="text-white mb-2">Hi, i'm</p>
          <h1 className="bg-linear-to-r from-brand-strong via-sky-500 to-brand bg-clip-text mb-2 pb-2 text-5xl font-semibold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            {site.name}
          </h1>
          <p className="mb-4 text-2xl text-white">
            {site.role}{" "}
            <span className="text-lg text-muted"> . {site.currentCompany}</span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            I build end-to-end digital solutions by combining full-stack
            development with modern DevOps and intelligent AI workflows. From
            designing intuitive frontends to deploying self-healing cloud
            infrastructure, I engineer software built to scale from day one.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3 font-medium text-ink transition-colors hover:bg-sky-300"
            >
              Contact me
            </a>
            <a
              href={site.resume}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-panel/60 px-6 py-3 font-medium text-fg transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:bg-panel-hover"
            >
              <div className="transition-transform duration-500 group-hover:animate-bounce">
                <DownloadIcon size={18} />
              </div>
              Download resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5">
            {socials.map(({ href, label, Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="text-muted transition-colors hover:text-brand"
              >
                <Icon size={24} />
              </a>
            ))}
          </div>
        </div>

        <div className="order-1 mx-auto lg:order-2 lg:ml-auto">
          <div className="rounded-full bg-linear-to-br from-brand/60 to-brand-strong/30 p-1 shadow-[0_0_80px_-10px_rgba(56,189,248,0.35)]">
            <img
              src={profilePic}
              alt={`Portrait of ${site.name}`}
              width="720"
              height="720"
              fetchPriority="high"
              className="size-56 rounded-full border-4 border-ink object-cover sm:size-72 lg:size-80"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
