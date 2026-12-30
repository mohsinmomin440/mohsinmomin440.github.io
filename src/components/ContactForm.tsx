"use client";

import type { SubmitEvent } from "react";
import { LuSend } from "react-icons/lu";
import { me } from "@/data/site";

const field =
  "mt-1.5 w-full rounded-md border border-secondary/60 bg-wash px-3.5 py-2.5 text-base font-normal text-primary transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-body hover:border-primary focus:border-primary focus:bg-white focus:shadow-[0_0_0_4px_#34495e33] focus:outline-none";

export default function ContactForm() {
  // There is no server: this opens the visitor's email app with the message filled in.
  function prepare(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const subject = `Portfolio message from ${get("name")}`;
    const body = [
      get("message"),
      "",
      get("name"),
      get("email"),
      get("company") && `Company: ${get("company")}`,
      get("project") && `Project: ${get("project")}`,
    ]
      .filter((line, i) => line || i === 1)
      .join("\n");
    window.location.href = `mailto:${me.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={prepare} className="grid content-start gap-4 font-medium text-primary sm:grid-cols-2">
      <label>
        Your name
        <input name="name" required autoComplete="name" placeholder="Full name" className={field} />
      </label>
      <label>
        Your email
        <input name="email" type="email" required autoComplete="email" placeholder="name@company.com" className={field} />
      </label>
      <label>
        Company (optional)
        <input name="company" autoComplete="organization" placeholder="Company name" className={field} />
      </label>
      <label>
        Type of project (optional)
        <input name="project" placeholder="Website or mobile app" className={field} />
      </label>
      <label className="sm:col-span-2">
        Message
        <textarea name="message" required rows={6} placeholder="Tell me about your project" className={field} />
      </label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button className="btn btn-main">
          Prepare email <LuSend aria-hidden />
        </button>
        <p className="max-w-sm flex-1 basis-56 font-normal text-body">
          This opens your email app with the message filled in, ready for you to send.
        </p>
      </div>
    </form>
  );
}
