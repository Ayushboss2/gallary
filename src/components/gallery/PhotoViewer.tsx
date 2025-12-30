import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Star, MoreVertical, Share2, Pencil, Trash2, Info } from 'lucide-react';
import { Photo } from '@/data/photos';
import { VideoPlayer } from './VideoPlayer';
import { useAutoHideControls } from '@/hooks/useAutoHideControls';

interface PhotoViewerProps {
  photo: Photo;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  hasNext: boolean;
  hasPrevious: boolean;
  dragY: number;
  isDragging: boolean;
}

export const PhotoViewer = memo(function PhotoViewer({
  photo,
  isOpen,
  onClose,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
  dragY,
  isDragging,
}: PhotoViewerProps) {
  const { controlsVisible, toggleControls, showControls } = useAutoHideControls();

  const opacity = Math.max(0, 1 - Math.abs(dragY) / 300);
  const isVideo = photo.type === 'video';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col"
          style={{ backgroundColor: `rgba(0, 0, 0, ${opacity})` }}
          onClick={!isVideo ? toggleControls : undefined}
          onMouseMove={!isVideo ? showControls : undefined}
        >
          {/* Top controls */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: controlsVisible ? 1 : 0, y: controlsVisible ? 0 : -20 }}
            transition={{ duration: 0.2 }}
            className="gallery-overlay-controls absolute top-0 left-0 right-0 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} className="gallery-icon-button">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-1">
              <button className="gallery-icon-button">
                <Info className="w-5 h-5" />
              </button>
              <button className="gallery-icon-button">
                <Star className="w-5 h-5" />
              </button>
              <button className="gallery-icon-button">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Main content area */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden">
            {isVideo ? (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: dragY,
                }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  type: isDragging ? 'tween' : 'spring',
                  duration: isDragging ? 0 : 0.3,
                  stiffness: 300,
                  damping: 30,
                }}
                className="w-full h-full flex items-center justify-center"
              >
                <VideoPlayer
                  src={photo.src}
                  className="w-full h-full"
                  autoPlay
                />
              </motion.div>
            ) : (
              <motion.img
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: dragY,
                }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  type: isDragging ? 'tween' : 'spring',
                  duration: isDragging ? 0 : 0.3,
                  stiffness: 300,
                  damping: 30,
                }}
                className="max-w-full max-h-full object-contain select-none"
                style={{ touchAction: 'none' }}
                draggable={false}
              />
            )}
          </div>

          {/* Bottom controls - hide for video as it has its own controls */}
          {!isVideo && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: controlsVisible ? 1 : 0, y: controlsVisible ? 0 : 20 }}
              transition={{ duration: 0.2 }}
              className="gallery-overlay-bottom absolute bottom-0 left-0 right-0 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="gallery-icon-button">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="gallery-icon-button">
                <Pencil className="w-5 h-5" />
              </button>
              <button className="gallery-icon-button">
                <Trash2 className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* Navigation hints */}
          {hasPrevious && (
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-32 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onPrevious();
              }}
            />
          )}
          {hasNext && (
            <div 
              className="absolute right-0 top-1/2 -translate-y-1/2 w-16 h-32 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
});
