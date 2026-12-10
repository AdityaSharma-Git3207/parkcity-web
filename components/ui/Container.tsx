import type { ReactNode } from "react";

/** Page width and side padding (the `shell` utility in globals.css). */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`shell ${className}`}>{children}</div>;
}
