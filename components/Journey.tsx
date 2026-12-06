import { GraduationCap, Users } from "lucide-react";
import { communities, experience } from "../lib/data";
import SectionHead from "./SectionHead";

export default function Journey() {
  return (
    <section id="experience" className="py-16 md:py-20 border-t border-outline-variant">
      <div className="mb-12"><SectionHead eyebrow="Experience & Education" title="Engineering Journey" /></div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 relative pl-6 border-l border-outline-variant flex flex-col gap-6">
          {experience.map((e) => (
            <article key={e.company} className="glass rounded-2xl p-6 relative flex flex-col gap-3">
              <span aria-hidden="true" className={`absolute -left-[31px] top-7 w-3 h-3 rounded-full ring-4 ring-background ${e.dot}`} />
              <header className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold">{e.company}</h3>
                  <p className={`font-mono text-xs ${e.roleColor}`}>{e.role}</p>
                </div>
                <span className="chip">{e.tag}</span>
              </header>
              <p className="text-[15px] leading-6 text-on-surface-variant">{e.text}</p>
            </article>
          ))}
        </div>
        <div className="lg:col-span-5 flex flex-col gap-6">
          <article className="glass rounded-2xl p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-md bg-primary/15 text-primary border border-primary/30 inline-flex items-center justify-center"><GraduationCap size={20} aria-hidden="true" /></span>
              <span className="font-mono text-xs text-on-surface-variant">2023 – 2028</span>
            </div>
            <header>
              <h3 className="text-xl font-semibold">Karabük University</h3>
              <p className="text-[13px] text-primary font-medium">Computer Engineering</p>
            </header>
            <p className="text-[15px] leading-6 text-on-surface-variant">



            </p>
          </article>
          <article className="glass rounded-2xl p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-md bg-secondary/15 text-secondary border border-secondary/30 inline-flex items-center justify-center"><Users size={20} aria-hidden="true" /></span>
              <h3 className="text-xl font-semibold">Community Roles</h3>
            </div>
            <ul className="flex flex-col gap-3">
              {communities.map((c) => (
                <li key={c.name} className="p-3.5 rounded-md bg-surface-container/60 border border-outline-variant">
                  <span className="block font-semibold">{c.name}</span>
                  <span className="text-[13px] text-on-surface-variant">{c.role}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
