import { memo, useState } from 'react';
import { Check, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PhotoThumbnailProps {
  id: string;
  src: string;
  alt: string;
  type?: 'image' | 'video';
  isSelected: boolean;
  isSelectionMode: boolean;
  onClick: () => void;
  onLongPressStart: () => void;
  onLongPressEnd: () => void;
  layoutId: string;
}

export const PhotoThumbnail = memo(function PhotoThumbnail({
  id,
  src,
  alt,
  type = 'image',
  isSelected,
  isSelectionMode,
  onClick,
  onLongPressStart,
  onLongPressEnd,
  layoutId,
}: PhotoThumbnailProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const isVideo = type === 'video';

  return (
    <div
      className="gallery-thumbnail group"
      onClick={onClick}
      onMouseDown={onLongPressStart}
      onMouseUp={onLongPressEnd}
      onMouseLeave={onLongPressEnd}
      onTouchStart={onLongPressStart}
      onTouchEnd={onLongPressEnd}
      data-photo-id={id}
    >
      {/* Shimmer loading placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 gallery-shimmer" />
      )}
      
      {/* Selection checkbox */}
      {isSelectionMode && (
        <div 
          className={cn(
            "selection-checkbox",
            isSelected && "selected"
          )}
        >
          {isSelected && <Check className="w-4 h-4 text-primary-foreground" />}
        </div>
      )}
      
      {/* Selection overlay */}
      {isSelectionMode && isSelected && (
        <div className="absolute inset-0 bg-primary/20 z-[5]" />
      )}

      {/* Video play icon overlay */}
      {isVideo && (
        <div className="absolute inset-0 flex items-center justify-center z-[6] pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
            <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
          </div>
        </div>
      )}

      {/* Video duration badge (could be added if API provides it) */}
      {isVideo && (
        <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/70 rounded text-white text-xs font-medium z-[6]">
          VIDEO
        </div>
      )}

      {isVideo ? (
        <video
          src={src}
          className={cn(
            "transition-opacity duration-300",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoadedData={() => setIsLoaded(true)}
          muted
          playsInline
          preload="metadata"
          data-layout-id={layoutId}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          className={cn(
            "transition-opacity duration-300",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          data-layout-id={layoutId}
        />
      )}
    </div>
  );
});
