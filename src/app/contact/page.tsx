import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { PageHead } from "@/components/ui";
import { education, me } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Mohsinali Momin, full stack developer, about a website or mobile app project." };

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" text="Have a project in mind? Get in touch." />
      <div className="wrap grid gap-x-16 gap-y-12 py-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:py-16">
        <ContactForm />
        <dl className="grid content-start gap-6 border-line sm:max-lg:grid-cols-2 max-lg:border-t max-lg:pt-10">
          <div>
            <dt className="font-head text-lg font-bold text-primary">Email</dt>
            <dd><a href={`mailto:${me.email}`} className="link break-all">{me.email}</a></dd>
          </div>
          <div>
            <dt className="font-head text-lg font-bold text-primary">GitHub</dt>
            <dd><a href={me.github} className="link break-all">{me.github.replace("https://", "")}</a></dd>
          </div>
          <div>
            <dt className="font-head text-lg font-bold text-primary">Location</dt>
            <dd>{me.location}</dd>
          </div>
          <div>
            <dt className="font-head text-lg font-bold text-primary">Studying</dt>
            <dd>{education.short}, {education.years}</dd>
          </div>
        </dl>
      </div>
    </>
  );
}
