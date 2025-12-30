import { useState, useCallback, useRef } from 'react';

interface UseSelectionModeProps {
  onSelectionChange?: (selectedIds: Set<string>) => void;
}

export function useSelectionMode({ onSelectionChange }: UseSelectionModeProps = {}) {
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);

  const startLongPress = useCallback((id: string) => {
    longPressTimer.current = setTimeout(() => {
      setIsSelectionMode(true);
      setSelectedIds(new Set([id]));
      onSelectionChange?.(new Set([id]));
    }, 500);
  }, [onSelectionChange]);

  const cancelLongPress = useCallback(() => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }, []);

  const toggleSelection = useCallback((id: string) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      onSelectionChange?.(newSet);
      return newSet;
    });
  }, [onSelectionChange]);

  const selectAll = useCallback((ids: string[]) => {
    const newSet = new Set(ids);
    setSelectedIds(newSet);
    onSelectionChange?.(newSet);
  }, [onSelectionChange]);

  const clearSelection = useCallback(() => {
    setIsSelectionMode(false);
    setSelectedIds(new Set());
    onSelectionChange?.(new Set());
  }, [onSelectionChange]);

  return {
    isSelectionMode,
    selectedIds,
    startLongPress,
    cancelLongPress,
    toggleSelection,
    selectAll,
    clearSelection,
  };
}
