import { useState, useEffect } from 'react';

const getScrollPosition = () => {
  const { scrollX: xPos, scrollY: yPos } = window;
  return { xPos, yPos };
};

const useScrollPosition = pxScrolled => {
  const [scrollPosition, setScrollPosition] = useState(() =>
    getScrollPosition()
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(getScrollPosition());
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isScrolled = scrollPosition.yPos > pxScrolled;

  return { scrollPosition, isScrolled };
};

export default useScrollPosition;
