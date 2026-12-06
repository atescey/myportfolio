import { Code, Mail, User } from "lucide-react";
import { profile } from "../lib/data";

const pill = "inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-container border border-outline-variant hover:border-primary/60 hover:bg-surface-container-high";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-20 border-t border-outline-variant">
      <div className="glass rounded-3xl p-5 md:p-12 flex flex-col items-start md:items-center md:text-center gap-6">
        <span className="eyebrow">Contact</span>
        <h2 className="text-[28px] md:text-4xl font-bold tracking-tight max-w-2xl text-balance">Get in touch.</h2>
        <p className="text-[15px] leading-6 text-on-surface-variant max-w-xl text-pretty">
          You can reach me via email or social links below.
        </p>
        <div className="flex flex-wrap md:justify-center gap-3 pt-2">
          <a href={`mailto:${profile.email}`} className={pill}><Mail size={18} className="text-primary" aria-hidden="true" /><span className="font-mono text-xs">{profile.email}</span></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={pill}><User size={18} className="text-secondary" aria-hidden="true" /><span className="font-mono text-xs">{profile.linkedinLabel}</span></a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={pill}><Code size={18} className="text-primary" aria-hidden="true" /><span className="font-mono text-xs">github.com/atescey</span></a>
        </div>
      </div>
    </section>
  );
}
