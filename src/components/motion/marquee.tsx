import type { ReactNode } from "react";

export function Marquee({
  items,
  reverse = false,
  className = "",
  separator,
}: {
  items: ReactNode[];
  reverse?: boolean;
  className?: string;
  separator?: ReactNode;
}) {
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <div key={i} className="flex items-center">
          <span className="px-6">{item}</span>
          {separator}
        </div>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <div className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"} hover:[animation-play-state:paused]`}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
