"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Download, FileText } from "lucide-react";

const options = [
  { label: "Türkçe", badge: "TR", href: encodeURI("/Ceyda Ateşoğlu CV - Tr.pdf"), download: "Ceyda Ateşoğlu CV - Tr.pdf" },
  { label: "English", badge: "ENG", href: encodeURI("/Ceyda Ateşoğlu CV - Eng.pdf"), download: "Ceyda Ateşoğlu CV - Eng.pdf" },
];

export default function CvMenu() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = itemRefs.current.filter((el): el is HTMLAnchorElement => el !== null);
    if (items.length === 0) return;

    const currentIndex = items.indexOf(document.activeElement as HTMLAnchorElement);
    const nextIndex =
      e.key === "ArrowDown"
        ? (currentIndex + 1) % items.length
        : (currentIndex - 1 + items.length) % items.length;
    items[nextIndex].focus();
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="p-0.5 rounded-full bg-gradient-to-r from-primary to-secondary">
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (!open) setOpen(true);
              requestAnimationFrame(() => itemRefs.current[0]?.focus());
            }
          }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container-high text-sm font-semibold whitespace-nowrap"
        >
          <Download size={16} className="text-primary" aria-hidden="true" />
          Download CV
          <ChevronDown
            size={14}
            className={`text-on-surface-variant transition-transform duration-150 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div
        id={menuId}
        role="menu"
        aria-hidden={!open}
        onKeyDown={handleMenuKeyDown}
        className={`absolute right-0 mt-2 min-w-[190px] max-w-[calc(100vw-2rem)] p-1.5 bg-surface-container border border-outline-variant rounded-xl shadow-2xl transition-all duration-150 ease-out motion-reduce:transition-none ${
          open ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-1 invisible pointer-events-none"
        }`}
      >
        {options.map((opt, index) => (
          <a
            key={opt.badge}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            role="menuitem"
            tabIndex={open ? 0 : -1}
            href={opt.href}
            download={opt.download}
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-on-surface hover:bg-surface-container-high hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:-outline-offset-2 transition-colors duration-150 motion-reduce:transition-none"
          >
            <FileText size={16} className="shrink-0" aria-hidden="true" />
            <span>{opt.label}</span>
            <span className="ml-auto font-mono text-[11px] px-1.5 py-0.5 rounded bg-surface-container-high text-on-surface-variant">
              {opt.badge}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
