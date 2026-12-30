"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LuEllipsis, LuX } from "react-icons/lu";
import { nav } from "@/data/site";

const tabs = nav.filter((n) => n.tab);
const more = nav.filter((n) => !n.tab);

const tab = "group flex w-full flex-col items-center gap-0.5 rounded-xl py-1.5 text-[0.7rem] leading-tight font-medium text-body aria-[current=page]:font-semibold aria-[current=page]:text-primary";
const pill = "grid h-8 w-12 place-items-center rounded-full text-xl transition-colors duration-200";

// The app-style bar at the bottom of phones and tablets. From `lg` up the header has the links.
export default function MobileNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const inMore = more.some(({ href }) => href === path);

  return (
    <div className="lg:hidden" onKeyDown={(e) => e.key === "Escape" && close()}>
      {open && <div aria-hidden onClick={close} className="fixed inset-0 z-20 bg-primary/50" />}
      <nav aria-label="Main" className="fixed inset-x-3 bottom-3 z-30 mx-auto max-w-md rounded-2xl border border-line bg-white shadow-[0_0.5rem_2rem_#2c3e5040]">
        <ul className="grid grid-cols-5 p-1.5">
          {tabs.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link href={href} onClick={close} aria-current={path === href ? "page" : undefined} className={tab}>
                <span className={`${pill} group-aria-[current=page]:bg-primary group-aria-[current=page]:text-white`}><Icon aria-hidden /></span>
                {label}
              </Link>
            </li>
          ))}
          <li>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="more-pages" className={`${tab} ${inMore ? "font-semibold text-primary" : ""}`}>
              <span className={`${pill} ${open ? "bg-mist text-primary" : inMore ? "bg-primary text-white" : ""}`}>
                {open ? <LuX aria-hidden /> : <LuEllipsis aria-hidden />}
              </span>
              More
            </button>
          </li>
        </ul>
        <ul id="more-pages" hidden={!open} className="enter absolute inset-x-0 bottom-full mb-3 grid grid-cols-3 gap-2 rounded-2xl border border-line bg-white p-3 [&[hidden]]:hidden">
          {more.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={close}
                aria-current={path === href ? "page" : undefined}
                className="flex flex-col items-center gap-2 rounded-xl bg-wash py-4 font-medium text-primary aria-[current=page]:bg-primary aria-[current=page]:text-white"
              >
                <Icon aria-hidden className="text-2xl" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
