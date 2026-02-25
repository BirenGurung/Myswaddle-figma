import { useEffect, useRef } from 'react';

export const useDragScroll = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startY = useRef(0);
  const scrollTop = useRef(0);
  const velocity = useRef(0);
  const lastY = useRef(0);
  const lastTime = useRef(0);
  const animationFrame = useRef<number>();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      startY.current = e.pageY;
      scrollTop.current = element.scrollTop;
      velocity.current = 0;
      lastY.current = e.pageY;
      lastTime.current = Date.now();
      element.style.cursor = 'grabbing';
      element.style.userSelect = 'none';
      
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();

      const y = e.pageY;
      const walk = startY.current - y;
      element.scrollTop = scrollTop.current + walk;

      // Calculate velocity for momentum
      const now = Date.now();
      const dt = now - lastTime.current;
      if (dt > 0) {
        velocity.current = (lastY.current - y) / dt;
      }
      lastY.current = y;
      lastTime.current = now;
    };

    const handleMouseUp = () => {
      if (!isDragging.current) return;
      
      isDragging.current = false;
      element.style.cursor = 'grab';
      element.style.userSelect = '';

      // Apply momentum scrolling
      const momentumScroll = () => {
        if (Math.abs(velocity.current) > 0.1) {
          element.scrollTop += velocity.current * 16; // 16ms frame time
          velocity.current *= 0.95; // Friction
          animationFrame.current = requestAnimationFrame(momentumScroll);
        }
      };
      
      if (Math.abs(velocity.current) > 0.5) {
        momentumScroll();
      }
    };

    const handleMouseLeave = () => {
      if (isDragging.current) {
        handleMouseUp();
      }
    };

    // Prevent click events when dragging
    const handleClick = (e: MouseEvent) => {
      if (Math.abs(velocity.current) > 0.5) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    element.style.cursor = 'grab';
    element.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('click', handleClick, true);

    return () => {
      element.style.cursor = '';
      element.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('click', handleClick, true);
      
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, []);

  return ref;
};
