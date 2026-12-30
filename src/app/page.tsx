import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { DownloadCv, Logo, order, Shot, Stack } from "@/components/ui";
import { education, facts, featured, me } from "@/data/site";
import { stack, tools } from "@/data/skills";

export default function Home() {
  const [lead, ...others] = featured;

  return (
    <>
      <section className="split">
        <div className="wrap split-grid md:min-h-[min(40rem,calc(100svh-4rem))]">
          <div className="self-center py-14 sm:py-20 md:pr-8 lg:pr-12">
            <h1 className="enter text-[clamp(2.9rem,1.7rem+5.2vw,5.5rem)] leading-[0.98] font-extrabold">{me.name}</h1>
            <p className="enter mt-6 text-xl font-medium text-white sm:text-2xl" style={order(1)}>
              {me.role} and BCA student at CHARUSAT
            </p>
            <p className="enter mt-3 max-w-xl text-lg" style={order(2)}>
              I build complete websites and mobile apps, from the Figma layout to the login, database
              and published product.
            </p>
            <div className="enter mt-8 flex flex-wrap gap-3" style={order(3)}>
              <Link href="/projects" className="btn btn-white">See my projects <LuArrowRight aria-hidden /></Link>
              <DownloadCv className="btn-ghost" />
            </div>
          </div>
          <div className="flex items-end justify-center max-md:-mx-5 max-md:bg-secondary max-md:px-5 max-md:pt-10 max-md:sm:-mx-8 md:pt-10 md:pl-6 lg:pl-10">
            {/* The light panel is exactly as wide as the photo, so the cut shoulders end at its edges. */}
            <div className="enter relative w-full max-w-72 overflow-clip rounded-t-3xl sm:max-w-80 md:max-w-none" style={order(2)}>
              <div aria-hidden className="absolute inset-x-0 top-[14%] bottom-0 rounded-t-3xl bg-linear-to-r from-panel from-50% to-mist to-50%" />
              <Image
                src="/mohsinali.webp"
                alt={`Portrait of ${me.name}`}
                width={900}
                height={1095}
                preload
                className="relative w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-16 lg:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 className="title-section">Featured projects</h2>
          <Link href="/projects" className="link">All projects <LuArrowRight aria-hidden /></Link>
        </div>

        <article className="mt-8 grid items-center gap-x-8 gap-y-10 md:grid-cols-[1.2fr_1fr] lg:grid-cols-[1.5fr_1fr] lg:gap-x-12">
          <Shot image={lead.image} phone={lead.phone} icon={lead.icon} />
          <div>
            <h3 className="text-3xl">{lead.name}</h3>
            <p className="mt-2 mb-4 text-lg">{lead.text}</p>
            <Stack items={lead.stack} />
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={lead.href} className="btn btn-main">Visit website <LuArrowRight aria-hidden /></a>
              {lead.code && <a href={lead.code} className="link">View code</a>}
            </div>
          </div>
        </article>

        <div className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-x-8">
          {others.map(({ name, text, image, icon, stack, href }) => (
            <article key={name} className="group relative">
              <Shot image={image} icon={icon} />
              <h3 className="mt-5 text-xl">
                {/* The link covers the whole card. */}
                <a href={href} className="decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">{name}</a>
              </h3>
              <p className="mt-1 mb-3 leading-snug">{text}</p>
              <Stack items={stack} />
            </article>
          ))}
        </div>
      </section>

      <section className="split">
        <div className="wrap split-grid">
          <div className="py-14 md:pr-8 lg:py-20 lg:pr-12">
            <h2 className="title-section">Education</h2>
            <p className="mt-6 max-w-lg font-head text-2xl leading-snug font-bold text-white">{education.degree}</p>
            <p className="mt-2 max-w-lg text-lg">{education.school}</p>
            <p className="text-lg">{education.years}</p>
            <p className="mt-6 max-w-lg">{me.lookingFor}</p>
            <Link href="/about" className="link mt-4">More about me <LuArrowRight aria-hidden /></Link>
          </div>
          <div className="border-white/15 py-14 max-md:border-t md:pl-8 lg:py-20 lg:pl-12">
            <h2 className="title-section">Built while studying</h2>
            <dl className="mt-6 space-y-4">
              {facts.map(({ big, small }) => (
                <div key={small} className="flex items-baseline gap-4">
                  <dt className="order-2 text-lg">{small}</dt>
                  <dd className="w-20 font-head text-4xl font-extrabold text-white">{big}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="wrap py-16 lg:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 className="title-section">Skills</h2>
          <Link href="/skills" className="link">How I use them <LuArrowRight aria-hidden /></Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {[...stack, tools].map(({ title, items }) => (
            <div key={title}>
              <h3 className="border-b-2 border-primary pb-2 text-lg">{title}</h3>
              <ul className="mt-4 space-y-3">
                {items.map(({ name, logo }) => (
                  <li key={name} className="flex items-center gap-3 font-medium"><Logo file={logo} size={24} /> {name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
