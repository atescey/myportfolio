import { Code, Eye, Server, Smartphone, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { skills } from "../lib/data";
import SectionHead from "./SectionHead";

function Group({ icon, title, items, tone = "text-primary" }: { icon: ReactNode; title: string; items: string[]; tone?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5"><span className={tone} aria-hidden="true">{icon}</span><h3 className="font-semibold">{title}</h3></div>
      <ul className="flex flex-wrap gap-2">{items.map((s) => <li key={s} className="chip chip-hover">{s}</li>)}</ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-16 md:py-20 border-t border-outline-variant">
      <div className="mb-12"><SectionHead eyebrow="Tech Stack & Skills" title="Tools & Technologies" /></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <div className="glass rounded-2xl p-6"><Group icon={<Code size={20} />} title="Languages" items={skills.languages} /></div>
        <div className="glass rounded-2xl p-6"><Group icon={<Server size={20} />} title="Web & Backend" items={skills.web} tone="text-secondary" /></div>
        <div className="glass rounded-2xl p-6 flex flex-col gap-5 md:col-span-2 lg:col-span-1">
          <Group icon={<Smartphone size={20} />} title="Mobile" items={skills.mobile} />
          <div className="pt-2 border-t border-outline-variant"><Group icon={<Eye size={20} />} title="AI & Computer Vision" items={skills.ai} tone="text-secondary" /></div>
          <div className="pt-2 border-t border-outline-variant"><Group icon={<Wrench size={20} />} title="Tools" items={skills.tools} /></div>
        </div>
      </div>
    </section>
  );
}
