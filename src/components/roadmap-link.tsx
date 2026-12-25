import type { AnchorHTMLAttributes, MouseEvent } from "react";

/** Public roadmap URL. Full document load is required because the page is standalone HTML. */
export const ROADMAP_HREF = "/roadmap";

export function RoadmapLink({
  href = ROADMAP_HREF,
  onClick,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.location.assign(href);
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

export function ProgramRoadmapHint() {
  return (
    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
      Not sure if this is right for you?{" "}
      <RoadmapLink className="font-semibold text-neon-cyan underline-offset-4 hover:underline">
        Get a free roadmap call
      </RoadmapLink>
    </p>
  );
}
