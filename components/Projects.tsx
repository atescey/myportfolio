"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Eye, Trophy } from "lucide-react";
import { moreRepos, projects, profile, type Project } from "../lib/data";
import SectionHead from "./SectionHead";

type Filter = "all" | "fullstack" | "mobile" | "ai";
const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "All" }, { id: "fullstack", label: "Full-Stack" }, { id: "mobile", label: "Mobile" }, { id: "ai", label: "AI/Vision" },
];

function Chips({ items }: { items: string[] }) {
  return <div className="flex flex-wrap gap-2">{items.map((c) => <span key={c} className="chip">{c}</span>)}</div>;
}

function Links({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {p.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="lnk">{l.label} →</a>
      ))}
    </div>
  );
}

function Shot({ p, priority }: { p: Project; priority?: boolean }) {
  const i = p.image;
  if (!i) return null;
  return (
    <div className={`shot ${i.aspect}`}>
      <Image src={i.src} alt={i.alt} width={i.w} height={i.h} priority={priority} className={`block w-full h-full ${i.fit}`} />
    </div>
  );
}

function Card({ p }: { p: Project }) {
  const base = `card ${p.span} glass rounded-2xl overflow-hidden`;
  if (p.layout === "featured") {
    return (
      <article className={base}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 md:p-8 items-center h-full">
          <div className="md:col-span-6 flex flex-col gap-4">
            {p.badge && (
              <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-tertiary/15 border border-tertiary/40 text-tertiary text-xs font-semibold">
                <Trophy size={16} aria-hidden="true" />{p.badge}
              </div>
            )}
            <header>
              <h3 className="text-2xl font-bold">{p.title}</h3>
              <p className="text-[15px] leading-6 text-on-surface-variant mt-1.5">{p.desc}</p>
            </header>
            <Chips items={p.chips} />
            <Links p={p} />
          </div>
          <div className="md:col-span-6"><Shot p={p} priority /></div>
        </div>
      </article>
    );
  }
  if (p.layout === "text") {
    return (
      <article className={`${base} p-6 flex flex-col justify-between gap-4`}>
        <header className="flex items-start gap-4">
          <span className="w-10 h-10 shrink-0 rounded-md bg-secondary/15 text-secondary border border-secondary/30 inline-flex items-center justify-center"><BadgeCheck size={20} aria-hidden="true" /></span>
          <div>
            <h3 className="text-xl font-semibold">{p.title}</h3>
            {p.note && <p className="font-mono text-xs text-on-secondary-container">{p.note}</p>}
          </div>
        </header>
        <p className="text-[15px] leading-6 text-on-surface-variant">{p.desc}</p>
        <footer className="pt-3 border-t border-outline-variant flex flex-col gap-3"><Chips items={p.chips} /><Links p={p} /></footer>
      </article>
    );
  }
  return (
    <article className={`${base} p-6 flex flex-col justify-between gap-5`}>
      <div className="flex flex-col gap-4">
        <Shot p={p} />
        <header>
          <h3 className="text-xl font-semibold">{p.title}</h3>
          <p className="text-[15px] leading-6 text-on-surface-variant mt-1.5">{p.desc}</p>
        </header>
      </div>
      <footer className="pt-3 border-t border-outline-variant flex flex-col gap-3"><Chips items={p.chips} /><Links p={p} /></footer>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projects.filter((p) => filter === "all" || p.cat === filter);

  return (
    <section id="projects" className="py-16 md:py-20 border-t border-outline-variant">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHead eyebrow="Featured Projects" title="Selected Builds" />
        <div role="tablist" aria-label="Filter projects by category" className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-surface-container border border-outline-variant self-start">
          {tabs.map((t) => {
            const on = filter === t.id;
            return (
              <button key={t.id} role="tab" aria-selected={on} onClick={() => setFilter(t.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold ${on ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}>
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {visible.map((p) => <Card key={p.title} p={p} />)}
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="card md:col-span-12 glass rounded-2xl p-6 flex flex-col justify-between gap-4 group">
          <header className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-on-secondary-container">github.com/atescey</span>
              <h3 className="text-xl font-semibold">More on GitHub</h3>
            </div>
            <span className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant text-primary group-hover:bg-primary group-hover:text-on-primary inline-flex items-center justify-center"><ArrowUpRight size={20} aria-hidden="true" /></span>
          </header>
          <p className="text-[15px] leading-6 text-on-surface-variant">More mobile and web projects, including a Rick and Morty app and a memory game with difficulty levels and best-score tracking.</p>
          <div className="pt-3 border-t border-outline-variant"><Chips items={moreRepos} /></div>
        </a>
      </div>

      {filter === "ai" && (
        <div className="mt-6 glass rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="w-10 h-10 shrink-0 rounded-md bg-primary/15 text-primary border border-primary/30 inline-flex items-center justify-center"><Eye size={20} aria-hidden="true" /></span>
            <div>
              <h3 className="font-semibold">KAF Teknoloji: Object Detection</h3>
              <p className="text-[15px] leading-6 text-on-surface-variant">Computer vision and object detection work with YOLOv8 and OpenCV, done as part of a team. Project details are not public yet.</p>
            </div>
          </div>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="lnk shrink-0">View on GitHub →</a>
        </div>
      )}
    </section>
  );
}
