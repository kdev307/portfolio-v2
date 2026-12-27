import { Pill } from "@/components/ui/Pill";

interface MarqueeProps {
  items: string[];
}

export function Marquee({ items }: MarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div className="mask-fade-x group relative w-full overflow-hidden py-2">
      <div className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap">
        {doubled.map((item, i) => (
          <Pill key={`${item}-${i}`} size="lg" shape="round" className="shrink-0">
            {item}
          </Pill>
        ))}
      </div>
    </div>
  );
}
