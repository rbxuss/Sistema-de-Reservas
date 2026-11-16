export function SkeletonCard() {
  return (
    <div className="background-color-white-5 border-width-default subtle-border corner-radius-2xl content-clipped presentation-animate-pulse">
      <div className="height-56 background-color-white-5" />
      <div className="padding-6 vertical-stack-gap-3">
        <div className="height-5 background-color-white-10 corner-radius-medium width-3-4" />
        <div className="height-3 background-color-white-5 corner-radius-medium width-full" />
        <div className="height-3 background-color-white-5 corner-radius-medium width-2-3" />
        <div className="height-10 background-color-white-5 corner-radius-xl margin-top-4" />
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 4 }) {
  return (
    <div className="background-color-111 border-width-default subtle-border corner-radius-2xl content-clipped presentation-animate-pulse">
      <div className="height-12 background-color-black-20 border-bottom subtle-border" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="height-14 border-bottom subtle-border layout-flex align-items-center padding-inline-4 layout-gap-4">
          <div className="height-3 background-color-white-5 corner-radius-medium width-10" />
          <div className="height-3 background-color-white-10 corner-radius-medium width-40" />
          <div className="height-3 background-color-white-5 corner-radius-medium width-48" />
          <div className="height-3 background-color-white-5 corner-radius-medium width-32" />
        </div>
      ))}
    </div>
  );
}
