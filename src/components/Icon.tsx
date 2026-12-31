interface IconProps {
  name: string;
  className?: string;
}

/** Material Symbols glyph. Decorative by default — pair it with visible text. */
export default function Icon({ name, className }: IconProps) {
  return (
    <span className={`material-symbols-outlined icon${className ? ` ${className}` : ""}`} aria-hidden="true">
      {name}
    </span>
  );
}
