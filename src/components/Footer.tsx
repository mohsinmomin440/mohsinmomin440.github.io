import Link from "next/link";
import type { IconType } from "react-icons";
import { LuDownload, LuLinkedin, LuMail, LuMapPin } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { education, me, nav } from "@/data/site";

const links: { icon: IconType; text: string; href: string; download?: boolean }[] = [
  { icon: SiGithub, text: me.github.replace("https://", ""), href: me.github },
  { icon: LuDownload, text: "Download CV (PDF)", href: me.cv, download: true },
];
if (me.linkedin) links.splice(1, 0, { icon: LuLinkedin, text: "LinkedIn profile", href: me.linkedin });

export default function Footer() {
  return (
    <footer className="split mt-auto">
      <div className="wrap split-grid">
        <div className="py-12 md:pr-8 lg:py-16 lg:pr-12">
          <h2 className="title-section max-w-lg">Have an internship or a junior role open?</h2>
          <p className="mt-3">I would be glad to hear from you.</p>
          <a href={`mailto:${me.email}`} className="btn btn-white mt-6 max-w-full max-sm:w-full max-sm:px-2 max-[22rem]:text-[0.9rem]">
            <LuMail aria-hidden /> {me.email}
          </a>
        </div>

        {/* On phones this is a full-width band in the second colour. */}
        <div className="py-10 max-md:-mx-5 max-md:bg-secondary max-md:px-5 max-md:sm:-mx-8 max-md:sm:px-8 md:py-12 md:pl-8 lg:py-16 lg:pl-12">
          <p className="font-head text-xl font-bold text-white">{me.name}</p>
          <p className="mt-1 leading-snug">{me.role}<br />{education.short}</p>
          <ul className="mt-5 divide-y divide-white/15 border-t border-white/15">
            {links.map(({ icon: Icon, text, href, download }) => (
              <li key={href}>
                <a href={href} download={download} className="flex min-h-12 items-center gap-3 font-medium text-white underline-offset-4 hover:underline">
                  <Icon aria-hidden className="shrink-0 text-lg text-mist" />
                  <span className="min-w-0 break-words">{text}</span>
                </a>
              </li>
            ))}
            <li className="flex min-h-12 items-center gap-3">
              <LuMapPin aria-hidden className="shrink-0 text-lg" /> {me.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="md:border-t md:border-white/15">
        <div className="wrap flex flex-col gap-x-8 py-6 lg:flex-row-reverse lg:items-center lg:justify-between lg:py-4">
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6 sm:flex sm:flex-wrap lg:gap-x-7 xl:gap-x-[2.125rem]">
              {nav.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-sm max-lg:mt-4 max-md:border-t max-md:border-white/15 max-md:pt-5">© 2026 {me.name}</p>
        </div>
      </div>
    </footer>
  );
}
