import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { toHref } from "../lib/router";
import { scrollToPath } from "../lib/sections";

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
}

export default function Link({ to, onClick, ...props }: LinkProps) {
  const href = toHref(to);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    // The URL already points here (the user scrolled away since), so no
    // hashchange will fire — scroll back to the section ourselves.
    if (!e.defaultPrevented && window.location.hash === href) {
      const heading = scrollToPath(to);
      if (heading) {
        e.preventDefault();
        heading.focus({ preventScroll: true });
      }
    }
  };

  return <a href={href} onClick={handleClick} {...props} />;
}
