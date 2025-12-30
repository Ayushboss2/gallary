import { useState, useCallback, useEffect, useRef } from 'react';
import { fetchGallery, MediaItem } from '@/lib/api';
import { Photo } from '@/data/photos';

interface UseGalleryApiOptions {
  limit?: number;
}

interface UseGalleryApiReturn {
  photos: Photo[];
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  total: number;
  loadMore: () => void;
  refresh: () => void;
}

function mediaItemToPhoto(item: MediaItem, index: number, page: number): Photo {
  return {
    id: `${page}-${index}-${item.name}`,
    name: item.name,
    src: item.url,
    alt: item.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' '),
    type: item.type,
    date: new Date(), // API doesn't provide dates, so we use current date
  };
}

export function useGalleryApi({ limit = 12 }: UseGalleryApiOptions = {}): UseGalleryApiReturn {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const loadingRef = useRef(false);

  const fetchPage = useCallback(async (pageNum: number, isRefresh: boolean = false) => {
    if (loadingRef.current) return;
    
    loadingRef.current = true;
    
    if (isRefresh) {
      setIsLoading(true);
    } else if (pageNum > 1) {
      setIsLoadingMore(true);
    }
    
    setError(null);

    try {
      const response = await fetchGallery(pageNum, limit);
      
      const newPhotos = response.data.map((item, index) => 
        mediaItemToPhoto(item, index, pageNum)
      );

      setPhotos(prev => isRefresh ? newPhotos : [...prev, ...newPhotos]);
      setTotal(response.total);
      setHasMore(response.data.length === limit && photos.length + newPhotos.length < response.total);
      setPage(pageNum);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load gallery');
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
      loadingRef.current = false;
    }
  }, [limit, photos.length]);

  const loadMore = useCallback(() => {
    if (!isLoadingMore && hasMore) {
      fetchPage(page + 1);
    }
  }, [fetchPage, page, isLoadingMore, hasMore]);

  const refresh = useCallback(() => {
    setPhotos([]);
    setPage(1);
    setHasMore(true);
    fetchPage(1, true);
  }, [fetchPage]);

  // Initial load
  useEffect(() => {
    fetchPage(1, true);
  }, []);

  return {
    photos,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    total,
    loadMore,
    refresh,
  };
}
