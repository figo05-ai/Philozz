'use client';

import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { SceneDirector } from './SceneDirector';

interface PortfolioCanvasProps {
  scrollProgress?: number;
  isWebGLDisabled?: boolean;
  isMotionDisabled?: boolean;
  isMobile?: boolean;
}

export function PortfolioCanvas({
  isWebGLDisabled = false,
  isMotionDisabled = false,
  isMobile = false,
}: PortfolioCanvasProps) {
  const [hasWebGLContextLoss, setHasWebGLContextLoss] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isIn3DZone, setIsIn3DZone] = useState(true);
  const scrollProgressRef = React.useRef<number>(0);
  const isIn3DZoneRef = React.useRef(true);

  // Passive natural scroll tracking without triggering React re-renders.
  // React state only flips when the viewport leaves/enters the visible 3D zone
  // so the render loop and canvas compositing stop below the Skills scene.
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? Math.min(1, Math.max(0, scrollY / totalHeight)) : 0;
      scrollProgressRef.current = progress;

      const inZone = progress < 0.56;
      if (inZone !== isIn3DZoneRef.current) {
        isIn3DZoneRef.current = inZone;
        setIsIn3DZone(inZone);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Monitor document visibility to suspend frame loop when tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Graceful fallback if WebGL is disabled or context is lost
  if (isWebGLDisabled || hasWebGLContextLoss) {
    return null;
  }

  // DPR hard-cap per requirements: max 1.0 mobile, 1.5 desktop
  const dprCap: [number, number] = isMobile ? [1, 1] : [1, 1.5];

  // Suspend frameloop and hide the canvas when the tab is hidden or the
  // visitor has scrolled past the visible 3D cosmos region.
  const shouldRunLoop = isTabVisible && isIn3DZone;
  const frameLoopMode: 'always' | 'demand' | 'never' = !shouldRunLoop
    ? 'never'
    : isMotionDisabled
      ? 'demand'
      : 'always';

  return (
    <div
      className="canvas-background-fixed"
      aria-hidden="true"
      style={{ visibility: shouldRunLoop ? 'visible' : 'hidden' }}
    >
      <Canvas
        dpr={dprCap}
        frameloop={frameLoopMode}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: true,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault();
            setHasWebGLContextLoss(true);
          });
        }}
      >
        <SceneDirector
          scrollProgressRef={scrollProgressRef}
          isMobile={isMobile}
          isMotionDisabled={isMotionDisabled}
        />
      </Canvas>
    </div>
  );
}
