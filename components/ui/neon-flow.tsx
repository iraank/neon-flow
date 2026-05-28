'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

// Helper for random hex colors
const randomColors = (count: number): string[] =>
  Array.from({ length: count }, () =>
    '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')
  );

interface TubesBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  enableClickInteraction?: boolean;
}

export function TubesBackground({
  children,
  className,
  enableClickInteraction = true,
}: TubesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const tubesRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;
    let removeResize: (() => void) | undefined;

    const initTubes = async () => {
      if (!canvasRef.current) return;

      try {
        // Dynamic import from CDN — works in browser only (hence 'use client')
        // @ts-ignore — CDN module has no TS types
        const module = await import(
          /* webpackIgnore: true */
          'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js'
        );
        const TubesCursor = module.default;

        if (!mounted) return;

        const app = TubesCursor(canvasRef.current, {
          tubes: {
            colors: ['#f967fb', '#53bc28', '#6958d5'],
            lights: {
              intensity: 200,
              colors: ['#83f36e', '#fe8a2e', '#ff008a', '#60aed5'],
            },
          },
        });

        tubesRef.current = app;
        setIsLoaded(true);

        // Keep canvas dimensions in sync with viewport
        const handleResize = () => {
          if (canvasRef.current) {
            canvasRef.current.width = window.innerWidth;
            canvasRef.current.height = window.innerHeight;
          }
        };

        window.addEventListener('resize', handleResize);
        removeResize = () => window.removeEventListener('resize', handleResize);
      } catch (err) {
        console.error('Failed to load TubesCursor:', err);
      }
    };

    initTubes();

    return () => {
      mounted = false;
      removeResize?.();
    };
  }, []);

  const handleClick = () => {
    if (!enableClickInteraction || !tubesRef.current) return;
    const colors = randomColors(3);
    const lightsColors = randomColors(4);
    tubesRef.current.tubes?.setColors?.(colors);
    tubesRef.current.tubes?.setLightsColors?.(lightsColors);
  };

  return (
    <div
      className={cn(
        'relative w-full h-full min-h-[400px] overflow-hidden bg-background',
        className
      )}
      onClick={handleClick}
    >
      {/* Three.js canvas — fills the entire container */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        style={{ touchAction: 'none' }}
      />

      {/* Fade-in overlay once the 3-D scene is ready */}
      <AnimatePresence>
        {isLoaded && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute inset-0 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Content layer — pointer-events re-enabled per child */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        {children}
      </div>
    </div>
  );
}

export default TubesBackground;
