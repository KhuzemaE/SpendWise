import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Renders simple styled divs as background cells
const GridMotion = ({ gradientColor = 'rgba(0,0,0,0.2)' }) => { // Removed items prop
  const gridRef = useRef(null);
  const rowRefs = useRef([]);
  const mouseXRef = useRef(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);

  // Total cells to render
  const totalCells = 28;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    gsap.ticker.lagSmoothing(0);

    const handleMouseMove = e => {
      mouseXRef.current = e.clientX;
    };

    const updateMotion = () => {
      const windowWidth = window.innerWidth || 1;
      const maxMoveAmount = 200;
      const baseDuration = 1.0;
      const inertiaFactors = [0.8, 0.6, 0.45, 0.3];

      rowRefs.current.forEach((row, index) => {
        if (row) {
          const direction = index % 2 === 0 ? 1 : -1;
          const moveRatio = (mouseXRef.current / windowWidth) - 0.5;
          const moveAmount = moveRatio * maxMoveAmount * direction;

          gsap.to(row, {
            x: moveAmount,
            duration: baseDuration + inertiaFactors[index % inertiaFactors.length],
            ease: 'power3.out',
            overwrite: 'auto'
          });
        }
      });
    };

    const ticker = gsap.ticker.add(updateMotion);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      gsap.ticker.remove(ticker);
    };
  }, []);

  return (
    <div ref={gridRef} className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      <section className="absolute inset-0 flex items-center justify-center">
        {/* Main grid container */}
        <div className="gap-4 flex-none relative w-[150vw] h-[150vh] grid grid-rows-4 grid-cols-1 rotate-[-15deg] origin-center opacity-70 dark:opacity-40">
          {[...Array(4)].map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="grid gap-4 grid-cols-7"
              style={{ willChange: 'transform' }}
              ref={el => (rowRefs.current[rowIndex] = el)}
            >
              {[...Array(7)].map((_, itemIndex) => {
                // RENDER EMPTY STYLED CELLS
                return (
                  <div key={itemIndex} className="relative aspect-square">
                    <div className="relative w-full h-full overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-800 opacity-50">
                       {/* You could add a subtle pattern or element here if desired */}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>
      {/* Optional: Add the radial gradient overlay if you still want it */}
      <div className="absolute inset-0" style={{
         background: `radial-gradient(circle, transparent 30%, ${gradientColor} 100%)` // Adjusted gradient
      }}></div>
    </div>
  );
};

export default GridMotion;

