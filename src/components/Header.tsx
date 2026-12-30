"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { me, nav } from "@/data/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="split sticky top-0 z-20" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-6 border-white/15 max-lg:border-b">
        <Link href="/" onClick={close} className="py-2 font-head text-lg font-bold text-white">{me.name}</Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2.5 grid size-11 place-items-center rounded-md text-2xl text-white lg:hidden"
        >
          {open ? <LuX aria-hidden /> : <LuMenu aria-hidden />}
        </button>
        <nav id="menu" aria-label="Main" className={`max-lg:max-h-[calc(100svh-4rem)] max-lg:w-full max-lg:overflow-y-auto max-lg:pb-4 ${open ? "" : "max-lg:hidden"}`}>
          <ul className="flex max-lg:flex-col lg:gap-7 xl:gap-[2.125rem]">
            {nav.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={close}
                  aria-current={path === href ? "page" : undefined}
                  className="flex min-h-11 items-center border-white font-medium transition-colors duration-200 hover:text-white aria-[current=page]:text-white max-lg:border-l-3 max-lg:border-transparent max-lg:pl-3 max-lg:aria-[current=page]:border-white lg:min-h-16 lg:border-y-3 lg:border-transparent lg:aria-[current=page]:border-b-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
