export function SkeletonCard() {
  return (
    <article className="animate-pulse rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="h-44 w-full rounded-xl bg-zinc-200" />
      <div className="mt-4 h-4 w-3/4 rounded bg-zinc-200" />
      <div className="mt-3 h-4 w-1/3 rounded bg-zinc-200" />
      <div className="mt-5 h-10 w-full rounded-xl bg-zinc-200" />
    </article>
  );
}
