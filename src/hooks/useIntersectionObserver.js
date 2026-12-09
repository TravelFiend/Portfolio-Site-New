import { useEffect, useRef, useState } from 'react';

const useIntersectionObserver = ({
  root = null,
  rootMargin,
  threshold = 0,
  triggerOnce = true
}) => {
  const [entry, setEntry] = useState({});
  const [node, setNode] = useState(null);
  const observerRef = useRef(null);

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const currentObserver = new window.IntersectionObserver(
      ([nextEntry]) => {
        setEntry(nextEntry);
        if (triggerOnce && nextEntry.isIntersecting) {
          currentObserver.disconnect();
        }
      },
      { root, rootMargin, threshold }
    );

    observerRef.current = currentObserver;

    if (node) {
      currentObserver.observe(node);
    }

    return () => currentObserver.disconnect();
  }, [node, root, rootMargin, threshold, triggerOnce]);

  return { entry, setNode };
};

export default useIntersectionObserver;
