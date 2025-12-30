import { useState, useCallback } from 'react';
import { Photo } from '@/data/photos';

interface UsePhotoViewerProps {
  photos: Photo[];
}

export function usePhotoViewer({ photos }: UsePhotoViewerProps) {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openViewer = useCallback((photoId: string) => {
    const index = photos.findIndex(p => p.id === photoId);
    if (index !== -1) {
      setCurrentIndex(index);
      setIsOpen(true);
    }
  }, [photos]);

  const closeViewer = useCallback(() => {
    setIsOpen(false);
    setCurrentIndex(null);
  }, []);

  const goToNext = useCallback(() => {
    if (currentIndex !== null && currentIndex < photos.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  }, [currentIndex, photos.length]);

  const goToPrevious = useCallback(() => {
    if (currentIndex !== null && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }, [currentIndex]);

  const currentPhoto = currentIndex !== null ? photos[currentIndex] : null;

  return {
    isOpen,
    currentIndex,
    currentPhoto,
    openViewer,
    closeViewer,
    goToNext,
    goToPrevious,
    hasNext: currentIndex !== null && currentIndex < photos.length - 1,
    hasPrevious: currentIndex !== null && currentIndex > 0,
  };
}
