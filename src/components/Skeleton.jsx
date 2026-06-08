export function SkeletonCard() {
  return (
    <div className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden animate-pulse">
      <div className="h-56 bg-white/5" />
      <div className="p-6 space-y-3">
        <div className="h-5 bg-white/10 rounded w-3/4" />
        <div className="h-3 bg-white/5 rounded w-full" />
        <div className="h-3 bg-white/5 rounded w-2/3" />
        <div className="h-10 bg-white/5 rounded-xl mt-4" />
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 4 }) {
  return (
    <div className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden animate-pulse">
      <div className="h-12 bg-black/20 border-b border-white/5" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-14 border-b border-white/5 flex items-center px-4 gap-4">
          <div className="h-3 bg-white/5 rounded w-10" />
          <div className="h-3 bg-white/10 rounded w-40" />
          <div className="h-3 bg-white/5 rounded w-48" />
          <div className="h-3 bg-white/5 rounded w-32" />
        </div>
      ))}
    </div>
  );
}
