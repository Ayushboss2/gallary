import { ImageOff } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-muted-foreground">
      <ImageOff className="w-16 h-16 mb-4 opacity-50" />
      <h2 className="text-xl font-medium mb-2">No media found</h2>
      <p className="text-sm text-center max-w-xs">
        Your gallery is empty. Upload some photos or videos to get started.
      </p>
    </div>
  );
}
