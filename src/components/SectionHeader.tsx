import type { ReactNode } from "react";

interface SectionHeaderProps {
  /** Section id; the heading gets `${id}-title` for aria-labelledby. */
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}

export default function SectionHeader({ id, index, label, title, lede, children }: SectionHeaderProps) {
  return (
    <header className="section-header">
      <p className="section-label">
        § {index} — {label}
      </p>
      <h2 id={`${id}-title`} className="section-title" tabIndex={-1}>
        {title}
      </h2>
      {lede && <p className="section-lede">{lede}</p>}
      {children}
    </header>
  );
}
