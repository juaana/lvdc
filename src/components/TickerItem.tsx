import type { ReactNode } from "react";

interface TickerItemProps {
  children: ReactNode;
}

export function TickerItem({ children }: TickerItemProps) {
  return (
    <span className="font-ibm-plex-mono text-[0.65rem] tracking-normal uppercase text-white flex items-center gap-2 before:content-['▸'] before:text-yellow-400 before:mr-2">
      {children}
    </span>
  );
}