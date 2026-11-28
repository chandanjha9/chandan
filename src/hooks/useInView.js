import { useEffect, useState } from 'react';

/** True while the element intersects the viewport (plus margin). */
export function useInView(ref, rootMargin = '0px') {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    io.observe(node);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}
