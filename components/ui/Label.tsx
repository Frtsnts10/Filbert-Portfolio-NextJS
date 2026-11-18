// Small chapter label: "02 — About". The number is the chapter's real position on the page.
export default function Label({ index, children }: { index: number; children: string }) {
  return (
    <span className="chapter-label">
      <span className="chapter-label__n">{String(index).padStart(2, "0")}</span>
      <span className="chapter-label__rule" aria-hidden="true" />
      {children}
    </span>
  );
}
