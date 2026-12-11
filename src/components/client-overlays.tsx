'use client';

import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';

const NeuralCanvas = dynamic(() => import('@/components/three-background').then(mod => mod.NeuralCanvas), {
  ssr: false,
});
const CustomCursor = dynamic(() => import('@/components/custom-cursor'), { ssr: false });
const AIChatbox = dynamic(() => import('@/components/ai-chatbox').then(mod => mod.AIChatbox), { ssr: false });

export function ClientOverlays() {
  const [decorations, setDecorations] = useState(false);
  useEffect(() => {
    // Retain the existing CSS background on small/touch screens and reduced-motion devices.
    // Avoid booting the decorative WebGL scene during the first mobile render.
    const media = window.matchMedia('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const update = () => {
      if (timeout !== undefined) clearTimeout(timeout);
      if (!media.matches) {
        setDecorations(false);
        return;
      }
      timeout = setTimeout(() => setDecorations(true), 1200);
    };
    update();
    media.addEventListener('change', update);
    return () => {
      if (timeout !== undefined) clearTimeout(timeout);
      media.removeEventListener('change', update);
    };
  }, []);
  return (
    <>
      {decorations && <NeuralCanvas />}
      {decorations && <CustomCursor />}
      <AIChatbox />
    </>
  );
}
