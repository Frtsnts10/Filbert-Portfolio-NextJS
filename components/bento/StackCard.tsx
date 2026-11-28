import Marquee from "@/components/ui/Marquee";
import { stack } from "@/data/portfolio";
import SpotlightCard from "./SpotlightCard";

export default function StackCard() {
  const half = Math.ceil(stack.length / 2);
  const rows = [stack.slice(0, half), stack.slice(half)];

  return (
    <SpotlightCard as="section" aria-labelledby="stack-title" className="flex flex-col gap-5 overflow-hidden py-6 md:col-span-6">
      <div className="px-6">
        <h2 id="stack-title" className="text-lg font-semibold">
          Stack
        </h2>
        <p className="mt-1 text-sm text-muted">What I build with every day.</p>
      </div>
      <div className="space-y-2.5">
        {rows.map((row, i) => (
          <Marquee key={i} reverse={i === 1} duration={i === 0 ? 38 : 44}>
            {row.map((t) => (
              <span key={t.name} className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-xl border border-line bg-surface-2 px-3.5 py-2 text-sm">
                <span className="flex h-6 min-w-6 items-center justify-center rounded-md px-1 font-mono text-[10px] font-semibold" style={{ background: `${t.color}22`, color: t.color }} aria-hidden="true">
                  {t.icon}
                </span>
                {t.name}
              </span>
            ))}
          </Marquee>
        ))}
      </div>
    </SpotlightCard>
  );
}
