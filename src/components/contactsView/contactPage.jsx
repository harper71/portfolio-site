import { site } from "../../data/siteConfig";
import SectionHeading from "../ui/SectionHeading";
import {
  ArrowRightIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from "../ui/Icons";

const details = [
  {
    label: "Email",
    Icon: MailIcon,
    text: site.email,
    href: `mailto:${site.email}`,
  },
  {
    label: "LinkedIn",
    Icon: LinkedinIcon,
    text: "Prince Azuka",
    href: site.linkedin,
    external: true,
  },
  { label: "Based in", Icon: MapPinIcon, text: site.location },
];

function Field({ label, id, className = "", children }) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function ContactPage() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(
      `${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            title="Let's build something together"
            intro="Roles, collaborations, or a hard problem you want a second pair of eyes on. Tell me what you're working on."
          />

          <dl className="mt-10 space-y-5">
            {details.map(({ label, Icon, text, href, external }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-panel text-brand">
                  <Icon size={18} />
                </span>
                <div>
                  <dt className="text-sm">{label}</dt>
                  <dd className="text-fg">
                    {href ? (
                      <a
                        href={href}
                        {...(external && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        className="underline-offset-4 hover:underline"
                      >
                        {text}
                      </a>
                    ) : (
                      text
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
            <div className="mb-6 border-b border-line pb-5">
              <h3 className="font-semibold text-fg">Send a message</h3>
              <p className="mt-1 text-sm">
                A few details help me reply with something useful. Sending opens
                your email app with the message ready to go.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Your Name" id="name">
                <input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className="field"
                />
              </Field>
              <Field label="Email" id="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="field"
                />
              </Field>
              <Field label="Subject" id="subject" className="md:col-span-2">
                <input
                  id="subject"
                  name="subject"
                  required
                  placeholder="Collaboration, role, or project"
                  className="field"
                />
              </Field>
              <Field label="Message" id="message" className="md:col-span-2">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="What are you building?"
                  className="field resize-none"
                />
              </Field>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-ink transition-colors hover:bg-sky-300 sm:w-auto"
              >
                Send message
                <ArrowRightIcon size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
