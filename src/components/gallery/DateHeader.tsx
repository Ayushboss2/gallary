import { memo } from 'react';

interface DateHeaderProps {
  label: string;
  photoCount: number;
  isSelectionMode: boolean;
  allSelected: boolean;
  onSelectAll: () => void;
}

export const DateHeader = memo(function DateHeader({
  label,
  photoCount,
  isSelectionMode,
  allSelected,
  onSelectAll,
}: DateHeaderProps) {
  return (
    <div className="gallery-date-header flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span>{label}</span>
        <span className="text-muted-foreground text-xs">
          {photoCount} {photoCount === 1 ? 'photo' : 'photos'}
        </span>
      </div>
      
      {isSelectionMode && (
        <button
          onClick={onSelectAll}
          className="text-xs text-primary hover:text-primary/80 font-medium transition-colors"
        >
          {allSelected ? 'Deselect all' : 'Select all'}
        </button>
      )}
    </div>
  );
});
