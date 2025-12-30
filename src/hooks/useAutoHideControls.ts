import { useState, useCallback, useRef, useEffect } from 'react';

interface UseAutoHideControlsProps {
  hideDelay?: number;
}

export function useAutoHideControls({ hideDelay = 2000 }: UseAutoHideControlsProps = {}) {
  const [controlsVisible, setControlsVisible] = useState(true);
  const hideTimer = useRef<NodeJS.Timeout | null>(null);

  const showControls = useCallback(() => {
    setControlsVisible(true);
    
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
    }
    
    hideTimer.current = setTimeout(() => {
      setControlsVisible(false);
    }, hideDelay);
  }, [hideDelay]);

  const toggleControls = useCallback(() => {
    setControlsVisible(prev => !prev);
    
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
    }
  }, []);

  const hideControls = useCallback(() => {
    setControlsVisible(false);
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
    }
  }, []);

  useEffect(() => {
    showControls();
    return () => {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
      }
    };
  }, [showControls]);

  return {
    controlsVisible,
    showControls,
    toggleControls,
    hideControls,
  };
}
