export default function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="text-[28px] md:text-4xl font-bold tracking-tight">{title}</h2>
    </div>
  );
}
