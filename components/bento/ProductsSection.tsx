"use client";

import { useState } from "react";
import { ArrowUpRight, Package } from "lucide-react";
import { PRODUCT_CATEGORIES, Product, ProductCategory } from "@/data/portfolio";
import { gradientFor } from "@/lib/format";
import SpotlightCard from "./SpotlightCard";
import { usePortfolio } from "./PortfolioProvider";

type Filter = "All" | ProductCategory;
const FILTERS: Filter[] = ["All", ...PRODUCT_CATEGORIES];

// Asymmetric rhythm on large screens; two-up on tablets; one column on phones.
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function BuyButton({ product, size = "md" }: { product: Product; size?: "md" | "lg" }) {
  const cls = `inline-flex items-center justify-center gap-1.5 rounded-xl font-medium transition-transform ${size === "lg" ? "h-12 px-6 text-base" : "h-11 px-4 text-sm"}`;
  if (!product.checkoutUrl) {
    return (
      <button type="button" disabled className={`${cls} cursor-not-allowed border border-line bg-surface-2 text-muted`} title="Not for sale yet">
        {product.sample ? "Coming soon" : "Unavailable"}
      </button>
    );
  }
  return (
    <a href={product.checkoutUrl} target="_blank" rel="noopener noreferrer" className={`${cls} bg-emerald text-bg hover:scale-[1.03] active:scale-95`}>
      {product.price === "Free" ? "Get Access" : "Buy Now"} <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export function Price({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <p className={`flex items-baseline gap-2 font-mono ${className}`}>
      <span className="text-lg font-medium">{product.price}</span>
      {product.originalPrice && (
        <>
          <s className="text-sm text-muted" aria-hidden="true">
            {product.originalPrice}
          </s>
          <span className="sr-only">, was {product.originalPrice}</span>
        </>
      )}
    </p>
  );
}

function ProductCard({ product, span }: { product: Product; span: string }) {
  const { openProduct } = usePortfolio();
  return (
    <SpotlightCard as="article" className={`flex flex-col overflow-hidden md:col-span-3 ${span}`}>
      <div className="relative h-40 overflow-hidden" style={{ background: gradientFor(product.id) }} aria-hidden="true">
        <Package className="absolute bottom-4 right-4 text-white/70" size={44} strokeWidth={1.25} />
        <div className="absolute left-4 top-4 flex gap-2">
          {product.sample && <span className="rounded-md bg-black/55 px-2 py-0.5 font-mono text-[11px] text-white">Sample</span>}
          {product.badge && <span className="rounded-md bg-emerald px-2 py-0.5 font-mono text-[11px] text-white">{product.badge}</span>}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{product.category}</p>
        <h3 className="text-lg font-semibold leading-snug">{product.title}</h3>
        <p className="text-sm leading-relaxed text-muted">{product.tagline}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <Price product={product} />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => openProduct(product.id)}
              className="inline-flex h-11 items-center rounded-xl border border-line bg-surface-2 px-4 text-sm font-medium transition-colors hover:border-line-hover"
              aria-label={`Details: ${product.title}`}
            >
              Details
            </button>
            <BuyButton product={product} />
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function ProductsSection() {
  const { products } = usePortfolio();
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <div id="products" className="flex flex-wrap items-end justify-between gap-4 pt-6 md:col-span-6 lg:col-span-12">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">Digital products</h2>
          <p className="mt-1 text-sm text-muted">Templates, starter kits and tools to build faster.</p>
        </div>
        <div role="group" aria-label="Filter products by category" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`h-10 rounded-full border px-4 text-sm transition-colors ${
                filter === f ? "border-accent bg-accent-solid text-accent-fg" : "border-line bg-surface text-muted hover:border-line-hover hover:text-fg"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted md:col-span-6 lg:col-span-12">No products in this category yet.</p>
      ) : (
        shown.map((p, i) => <ProductCard key={p.id} product={p} span={SPANS[i % SPANS.length]} />)
      )}
    </>
  );
}
