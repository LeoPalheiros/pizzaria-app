export default function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-linha bg-carvao-900" aria-hidden="true">
      <div className="aspect-square bg-carvao-800" />
      <div className="space-y-3 p-5">
        <div className="h-5 w-2/3 rounded bg-carvao-800" />
        <div className="h-4 w-full rounded bg-carvao-800" />
        <div className="h-10 w-full rounded-full bg-carvao-800" />
      </div>
    </div>
  )
}
