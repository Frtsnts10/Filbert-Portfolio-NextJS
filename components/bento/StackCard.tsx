import { stackGroups } from "@/data/about";
import { Badge, Card } from "velune-ui";

// Core tech stack: categorized badge rows (rendered inside the About section grid).
export default function StackCard() {
  return (
    <Card role="region" aria-labelledby="stack-title" size="lg" className="flex flex-col gap-5 lg:col-span-6">
      <div>
        <h3 id="stack-title" className="text-lg font-semibold">
          Core tech stack
        </h3>
        <p className="mt-1 text-sm text-muted">What I build with every day.</p>
      </div>
      <div className="space-y-4">
        {stackGroups.map((g) => (
          <div key={g.label}>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{g.label}</p>
            <ul className="mt-2 flex flex-wrap gap-2" aria-label={g.label}>
              {g.items.map((t) => (
                <li key={t}>
                  <Badge variant="outline" size="md">
                    {t}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>
  );
}
