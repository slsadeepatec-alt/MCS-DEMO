export function CardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs animate-pulse"
    >
      <div className="h-52 w-full bg-slate-200" />
      <div className="space-y-3 p-6">
        <div className="h-5 w-2/3 rounded-md bg-slate-200" />
        <div className="h-4 w-full rounded-md bg-slate-100" />
        <div className="h-4 w-5/6 rounded-md bg-slate-100" />
        <div className="pt-3 flex gap-2">
          <div className="h-9 flex-1 rounded-lg bg-slate-200" />
          <div className="h-9 w-24 rounded-lg bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-hidden="true" className="space-y-3 animate-pulse">
      <div className="h-10 w-full rounded-xl bg-slate-200" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-14 w-full rounded-xl bg-slate-100" />
      ))}
    </div>
  );
}
