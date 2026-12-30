"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { me, nav } from "@/data/site";

// Below `lg` the links are in MobileNav instead.
export default function Header() {
  const path = usePathname();

  return (
    <header className="split sticky top-0 z-20">
      <div className="wrap flex min-h-16 items-center justify-between gap-x-6 border-white/15 max-lg:border-b">
        <Link href="/" className="py-2 font-head text-lg font-bold text-white">{me.name}</Link>
        <nav aria-label="Main" className="max-lg:hidden">
          <ul className="flex gap-7 xl:gap-[2.125rem]">
            {nav.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                  className="flex min-h-16 items-center border-y-3 border-transparent font-medium transition-colors duration-200 hover:text-white aria-[current=page]:border-b-white aria-[current=page]:text-white"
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
