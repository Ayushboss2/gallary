export function LoadingGrid() {
  return (
    <div className="gallery-grid">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="gallery-thumbnail">
          <div className="absolute inset-0 gallery-shimmer" />
        </div>
      ))}
    </div>
  );
}

export function LoadingMore() {
  return (
    <div className="flex justify-center py-8">
      <div className="flex items-center gap-2 text-muted-foreground">
        <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        <span className="text-sm">Loading more...</span>
      </div>
    </div>
  );
}
