'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Confetti = dynamic(() => import('react-confetti'), { ssr: false });

const CONFETTI_STYLE = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  pointerEvents: 'none',
  zIndex: 9999,
};

export default function ConfettiEffect() {
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });
  const [recycle, setRecycle] = useState(true);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let frameId = null;

    const updateDimensions = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    const handleResize = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        updateDimensions();
      });
    };

    updateDimensions();
    window.addEventListener('resize', handleResize, { passive: true });

    // Permitir uma chuva de confetes no carregamento e parar a reciclagem após 5 segundos
    const timer = setTimeout(() => {
      setRecycle(false);
    }, 5000);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      clearTimeout(timer);
    };
  }, []);

  if (isDone || windowDimensions.width === 0) {
    return null;
  }

  const numberOfPieces = windowDimensions.width < 640 ? 120 : 200;

  return (
    <Confetti
      width={windowDimensions.width}
      height={windowDimensions.height}
      recycle={recycle}
      numberOfPieces={numberOfPieces}
      gravity={0.15}
      onConfettiComplete={() => setIsDone(true)}
      style={CONFETTI_STYLE}
    />
  );
}
