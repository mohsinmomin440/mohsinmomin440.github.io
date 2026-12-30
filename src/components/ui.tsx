import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { IconType } from "react-icons";
import { LuDownload } from "react-icons/lu";
import { me } from "@/data/site";

export const order = (i: number) => ({ "--i": i }) as CSSProperties;

// The dark band at the top of every page except Home. `action` sits in the right colour.
export function PageHead({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="split">
      <div className="wrap split-grid items-end gap-y-6 py-12 lg:py-20">
        <div className="enter md:pr-8 lg:pr-12">
          <h1 className="title-page">{title}</h1>
          <p className="mt-3 max-w-xl text-lg">{text}</p>
        </div>
        {action && <div className="enter md:pl-8 lg:pl-12" style={order(1)}>{action}</div>}
      </div>
    </div>
  );
}

// A row with its title on the left and its content on the right.
export function Row({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-5 border-line lg:gap-x-12 py-9 not-first:border-t md:grid-cols-[11rem_minmax(0,1fr)] lg:grid-cols-[16rem_minmax(0,1fr)] lg:py-12">
      <div>
        <h2 className="text-2xl">{title}</h2>
        {note && <p className="mt-1 leading-snug">{note}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function Logo({ file, size = 28 }: { file: string; size?: number }) {
  return (
    <Image
      src={`/logos/${file}.svg`}
      alt=""
      width={size}
      height={size}
      className="shrink-0"
      style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }}
    />
  );
}

// A project screenshot, with the phone view in front when there is one.
export function Shot({ image, phone, icon: Icon, eager }: { image?: string; phone?: string; icon?: IconType; eager?: boolean }) {
  return (
    <div className="relative">
      <div className="aspect-[16/10] overflow-clip rounded-lg border border-line bg-secondary">
        {image ? (
          <Image src={image} alt="" width={960} height={600} loading={eager ? "eager" : "lazy"} className="size-full object-cover object-top" />
        ) : (
          Icon && (
            <div className="grid size-full place-items-center bg-linear-to-r from-primary from-50% to-secondary to-50% text-6xl text-white">
              <Icon aria-hidden />
            </div>
          )
        )}
      </div>
      {phone && (
        <Image
          src={phone}
          alt=""
          width={300}
          height={615}
          className="absolute right-[5%] -bottom-5 w-[19%] rounded-lg border-3 border-white shadow-xl shadow-primary/30 sm:rounded-xl"
        />
      )}
    </div>
  );
}

export function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
      {items.map((s) => (
        <li key={s} className="rounded bg-wash px-2.5 py-0.5 text-sm font-medium text-secondary">{s}</li>
      ))}
    </ul>
  );
}

export function DownloadCv({ className = "btn-line" }: { className?: string }) {
  return (
    <a href={me.cv} download className={`btn ${className}`}>
      <LuDownload aria-hidden /> Download CV
    </a>
  );
}
