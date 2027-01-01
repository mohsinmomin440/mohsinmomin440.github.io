import type { Metadata } from "next";
import { LuArrowRight } from "react-icons/lu";
import { PageHead, Shot, Stack } from "@/components/ui";
import { apps, featured, me, slug, websites } from "@/data/site";

export const metadata: Metadata = { title: "Projects", description: "Live websites, mobile apps and software by Mohsinali Momin, with screenshots, live links and source code." };

const filters = [
  { id: "all", label: "All" },
  { id: "website", label: "Websites" },
  { id: "app", label: "Apps and software" },
];

const projects = [
  ...websites.map(({ live, code, ...p }) => ({
    ...p,
    type: "website",
    note: "Website",
    icon: undefined,
    links: [{ href: live, label: "Visit website" }, { href: code, label: "View code" }],
  })),
  ...apps.map(({ field, kind, parts, ...p }) => ({
    ...p,
    type: "app",
    note: `${field}, ${kind}`,
    phone: undefined,
    points: parts.map((x) => ({ title: `${x.title}:`, text: x.text })),
  })),
];

// The main project on the home page comes first here too.
const isLead = (p: { name: string }) => Number(p.name === featured[0].name);
projects.sort((a, b) => isLead(b) - isLead(a));

export default function Projects() {
  return (
    <>
      <PageHead
        title="Projects"
        text="Websites you can open now, and the apps and software I have built."
        action={<a href={me.github} className="btn btn-ghost">All code on GitHub <LuArrowRight aria-hidden /></a>}
      />
      {/* The filter is plain CSS: the checked radio button hides the other kind of project. */}
      <div className="wrap py-10 has-[#website:checked]:[&_[data-kind=app]]:hidden has-[#app:checked]:[&_[data-kind=website]]:hidden lg:py-14">
        <fieldset>
          <legend className="sr-only">Show</legend>
          <div className="flex flex-wrap gap-2">
            {filters.map(({ id, label }, i) => (
              <label
                key={id}
                className="relative flex min-h-11 cursor-pointer items-center rounded-md border border-line px-4 font-semibold text-primary transition-colors duration-200 hover:border-primary has-checked:border-primary has-checked:bg-primary has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-secondary"
              >
                <input type="radio" name="filter" id={id} defaultChecked={i === 0} className="absolute inset-0 cursor-pointer opacity-0" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {projects.map(({ name, type, note, text, image, phone, icon, points, stack, links }, i) => (
          <article
            key={name}
            id={slug(name)}
            data-kind={type}
            className="grid items-center gap-x-8 gap-y-10 border-b border-line py-12 last:border-0 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr] lg:gap-x-14 lg:py-16"
          >
            <Shot image={image} phone={phone} icon={icon} eager={i === 0} />
            <div>
              <h2 className="text-3xl">{name}</h2>
              <p className="font-medium text-secondary">{note}</p>
              <p className="mt-3 text-lg leading-snug">{text}</p>
              <ul className="mt-4 mb-5 list-disc space-y-1 pl-5 marker:text-secondary">
                {points.map((p) => (
                  <li key={p.title}><strong className="text-primary">{p.title}</strong> {p.text}</li>
                ))}
              </ul>
              <Stack items={stack} />
              {links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {links.map(({ href, label }, j) => (
                    <a key={href} href={href} aria-label={`${label}: ${name}`} className={`btn ${j === 0 ? "btn-main" : "btn-line"}`}>{label}</a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
