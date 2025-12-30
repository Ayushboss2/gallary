import { useMemo, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { X } from 'lucide-react';
import { PhotoThumbnail } from './PhotoThumbnail';
import { DateHeader } from './DateHeader';
import { PhotoViewer } from './PhotoViewer';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';
import { LoadingGrid, LoadingMore } from './LoadingGrid';
import { Photo, groupPhotosByDate } from '@/data/photos';
import { useSelectionMode } from '@/hooks/useSelectionMode';
import { usePhotoViewer } from '@/hooks/usePhotoViewer';
import { useGalleryApi } from '@/hooks/useGalleryApi';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';

export function PhotoGrid() {
  const {
    photos,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    total,
    loadMore,
    refresh,
  } = useGalleryApi({ limit: 12 });

  const groups = useMemo(() => groupPhotosByDate(photos), [photos]);
  
  const {
    isSelectionMode,
    selectedIds,
    startLongPress,
    cancelLongPress,
    toggleSelection,
    selectAll,
    clearSelection,
  } = useSelectionMode();

  const {
    isOpen,
    currentPhoto,
    openViewer,
    closeViewer,
    goToNext,
    goToPrevious,
    hasNext,
    hasPrevious,
  } = usePhotoViewer({ photos });

  const { sentinelRef } = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    isLoading: isLoadingMore,
  });

  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handlePhotoClick = useCallback((photo: Photo) => {
    if (isSelectionMode) {
      toggleSelection(photo.id);
    } else {
      openViewer(photo.id);
    }
  }, [isSelectionMode, toggleSelection, openViewer]);

  const handleSelectAllForGroup = useCallback((groupPhotos: Photo[]) => {
    const groupIds = groupPhotos.map(p => p.id);
    const allSelected = groupIds.every(id => selectedIds.has(id));
    
    if (allSelected) {
      groupIds.forEach(id => toggleSelection(id));
    } else {
      selectAll([...selectedIds, ...groupIds]);
    }
  }, [selectedIds, toggleSelection, selectAll]);

  // Handle pan gestures for viewer
  const handlePan = useCallback((event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(true);
    setDragY(info.offset.y);
  }, []);

  const handlePanEnd = useCallback((event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    
    // Vertical swipe to dismiss
    if (Math.abs(info.velocity.y) > 500 || Math.abs(info.offset.y) > 150) {
      closeViewer();
    }
    
    // Horizontal swipe for navigation
    if (Math.abs(info.velocity.x) > 500 || Math.abs(info.offset.x) > 100) {
      if (info.velocity.x > 0 && hasPrevious) {
        goToPrevious();
      } else if (info.velocity.x < 0 && hasNext) {
        goToNext();
      }
    }
    
    setDragY(0);
  }, [closeViewer, goToNext, goToPrevious, hasNext, hasPrevious]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          if (hasPrevious) goToPrevious();
          break;
        case 'ArrowRight':
          if (hasNext) goToNext();
          break;
        case 'Escape':
          closeViewer();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, hasNext, hasPrevious, goToNext, goToPrevious, closeViewer]);

  // Lock body scroll when viewer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <LoadingGrid />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <ErrorState message={error} onRetry={refresh} />
      </div>
    );
  }

  // Empty state
  if (photos.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <EmptyState />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Selection mode header */}
      <AnimatePresence>
        {isSelectionMode && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="sticky top-0 z-30 bg-background border-b border-border px-4 py-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <button 
                onClick={clearSelection}
                className="p-2 hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="font-medium">
                {selectedIds.size} selected
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Total count header */}
      {total > 0 && (
        <div className="px-4 py-2 text-sm text-muted-foreground">
          {total} items
        </div>
      )}

      {/* Photo groups */}
      <div className="pb-safe">
        {groups.map((group) => {
          const groupIds = group.photos.map(p => p.id);
          const allSelected = groupIds.every(id => selectedIds.has(id));

          return (
            <div key={group.label}>
              <DateHeader
                label={group.label}
                photoCount={group.photos.length}
                isSelectionMode={isSelectionMode}
                allSelected={allSelected}
                onSelectAll={() => handleSelectAllForGroup(group.photos)}
              />
              <div className="gallery-grid">
                {group.photos.map((photo) => (
                  <PhotoThumbnail
                    key={photo.id}
                    id={photo.id}
                    src={photo.src}
                    alt={photo.alt}
                    type={photo.type}
                    isSelected={selectedIds.has(photo.id)}
                    isSelectionMode={isSelectionMode}
                    onClick={() => handlePhotoClick(photo)}
                    onLongPressStart={() => startLongPress(photo.id)}
                    onLongPressEnd={cancelLongPress}
                    layoutId={`photo-${photo.id}`}
                  />
                ))}
              </div>
            </div>
          );
        })}

        {/* Infinite scroll sentinel */}
        <div ref={sentinelRef} />

        {/* Loading more indicator */}
        {isLoadingMore && <LoadingMore />}
      </div>

      {/* Full-screen photo viewer with gesture handling */}
      {currentPhoto && (
        <motion.div
          className="fixed inset-0 z-50"
          onPan={handlePan}
          onPanEnd={handlePanEnd}
          style={{ touchAction: 'none' }}
        >
          <PhotoViewer
            photo={currentPhoto}
            isOpen={isOpen}
            onClose={closeViewer}
            onNext={goToNext}
            onPrevious={goToPrevious}
            hasNext={hasNext}
            hasPrevious={hasPrevious}
            dragY={dragY}
            isDragging={isDragging}
          />
        </motion.div>
      )}
    </div>
  );
}
