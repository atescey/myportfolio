import { ArrowDown, CircleCheck, Terminal } from "lucide-react";

export default function Hero() {
  return (
    <section id="about" className="pt-16 pb-20 md:pt-24 md:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-7 flex flex-col items-start gap-6">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-container border border-outline-variant">
          <span className="relative flex h-2.5 w-2.5"><span className="pulse relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" /></span>
          <span className="font-mono text-xs text-on-surface-variant">Open to Computer Engineering Roles</span>
        </div>
        <h1 className="text-[32px] md:text-[56px] leading-[1.1] font-extrabold tracking-tight text-balance">
          Hi, I’m <span className="text-primary">Ceyda Ateşoğlu.</span>
        </h1>
        <p className="text-lg text-on-surface-variant max-w-prose text-pretty">
          Computer Engineering student building scalable full-stack web platforms, cross-platform mobile apps and computer vision systems.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary text-on-primary font-semibold shadow-lg hover:opacity-95 text-sm">
            Explore Projects<ArrowDown size={16} aria-hidden="true" />
          </a>
          <a href="#contact" className="inline-flex items-center px-6 py-3.5 rounded-full bg-surface-container border border-outline-variant font-semibold hover:border-primary/60 hover:bg-surface-container-high text-sm">Get in Touch</a>
        </div>
      </div>
      <div className="lg:col-span-5 relative">
        <div aria-hidden="true" className="absolute -top-6 -right-4 w-24 h-24 rounded-xl border border-primary/30 bg-primary/5 rotate-12" />
        <div aria-hidden="true" className="absolute -bottom-6 -left-4 w-20 h-20 rounded-full border border-secondary/40 bg-secondary/10" />
        <div className="rounded-xl overflow-hidden relative z-10 shadow-2xl bg-surface-container-lowest border border-outline-variant">
          <div className="px-5 py-3.5 bg-surface-container border-b border-outline-variant flex items-center justify-between">
            <div className="flex gap-2"><span className="w-3 h-3 rounded-full bg-primary/80" /><span className="w-3 h-3 rounded-full bg-secondary/80" /><span className="w-3 h-3 rounded-full bg-outline/50" /></div>
            <span className="font-mono text-xs text-on-surface-variant">ceyda.profile.ts</span>
            <Terminal size={18} className="text-primary" aria-hidden="true" />
          </div>
          <div className="p-6 font-mono text-sm space-y-1.5 overflow-x-auto leading-relaxed text-on-surface-variant" aria-hidden="true">
            <div><span className="text-on-secondary-container font-semibold">const</span> <span className="text-on-surface font-semibold">ceyda</span> = {"{"}</div>
            <div className="pl-5">role: <span className="text-primary">&quot;Full-Stack &amp; Mobile Dev&quot;</span>,</div>
            <div className="pl-5">focus: [</div>
            <div className="pl-10"><span className="text-primary">&quot;Next.js&quot;</span>, <span className="text-primary">&quot;.NET 10&quot;</span>,</div>
            <div className="pl-10"><span className="text-primary">&quot;React Native&quot;</span>, <span className="text-primary">&quot;YOLOv8&quot;</span></div>
            <div className="pl-5">],</div>
            <div className="pl-5">hackathonWinner: <span className="text-tertiary font-semibold">true</span></div>
            <div>{"};"}</div>
          </div>
          <div className="px-5 py-3 bg-surface-container-low border-t border-outline-variant flex items-center justify-between font-mono text-xs">
            <span className="text-success inline-flex items-center gap-1.5"><CircleCheck size={16} aria-hidden="true" />Ready to ship</span>
            <span className="text-on-surface-variant">3rd-year Computer Eng.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
