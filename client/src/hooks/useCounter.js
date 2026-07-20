import { useEffect, useRef, useState } from 'react';

/**
 * Counts up from 0 to `target` once the element scrolls into view.
 */
export default function useCounter(target, threshold = 0.4) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const step = Math.max(1, Math.round(target / 60));
          let cur = 0;
          const tick = () => {
            cur += step;
            if (cur >= target) {
              setCount(target);
              return;
            }
            setCount(cur);
            requestAnimationFrame(tick);
          };
          tick();
          io.unobserve(entry.target);
        });
      },
      { threshold }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [target, threshold]);

  return [ref, count];
}
