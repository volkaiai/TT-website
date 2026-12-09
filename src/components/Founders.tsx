import Image from "next/image";
import { FOUNDERS } from "@/data/company";

export function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export function Founders() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:max-w-4xl">
      {FOUNDERS.map((f) => (
        <li key={f.name} className="group overflow-hidden rounded-[28px] border border-line bg-white">
          <div className="relative aspect-[4/4.2] overflow-hidden bg-mist">
            <Image src={f.photo} alt={`${f.name}, ${f.role} of TechToly`} fill sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
            <span className="bg-grad absolute bottom-0 left-0 h-1.5 w-full" />
          </div>
          <div className="flex items-center justify-between gap-4 p-6 md:p-7">
            <div>
              <h3 className="font-display text-2xl font-semibold">{f.name}</h3>
              <p className="mt-1 text-ink-2">{f.role}</p>
            </div>
            <a href={f.linkedin} target="_blank" rel="noopener" aria-label={`${f.name} on LinkedIn`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-navy transition-colors hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white">
              <LinkedInIcon size={17} />
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
