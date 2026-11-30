import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import { SITE } from "@/lib/site";

// One compact bridge to the commercial storefront. Everything for sale lives there, not here.
export default function AkarcodeBridgeCard() {
  return (
    <SpotlightCard as="section" aria-labelledby="akarcode-title" className="flex flex-col justify-between gap-4 p-6 sm:p-8 md:col-span-6 lg:col-span-12 lg:flex-row lg:items-center">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">Akarcode Studio</p>
        <h2 id="akarcode-title" className="mt-2 text-xl font-semibold sm:text-2xl">
          Looking for digital products or a custom build?
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          My commercial side lives at Akarcode Studio: ready-made digital products, free resources and custom service packages.
        </p>
      </div>
      <a
        href={SITE.akarcode}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 flex-shrink-0 items-center gap-2 self-start rounded-xl bg-accent-solid px-5 text-sm font-medium text-accent-fg transition-transform hover:scale-[1.03] active:scale-95 lg:self-auto"
      >
        Visit Akarcode Studio <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </SpotlightCard>
  );
}
