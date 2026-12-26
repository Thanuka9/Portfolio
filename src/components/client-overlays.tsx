'use client';

import dynamic from 'next/dynamic';
import React, { lazy, Suspense, useEffect, useState } from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';
import { GlobalErrorBoundary } from '@/components/error-boundary';

const NeuralCanvas = dynamic(() => import('@/components/three-background').then(mod => mod.NeuralCanvas), {
  ssr: false,
});
const CustomCursor = dynamic(() => import('@/components/custom-cursor'), { ssr: false });
const AIChatbox = lazy(() => import('@/components/ai-chatbox').then(mod => ({ default: mod.AIChatbox })));

// Keep the familiar launcher available on first paint; the assistant and its
// local retrieval logic do not need to hydrate until a visitor opens it.
function ChatLauncher({ onOpen, loading = false }: { onOpen?: () => void; loading?: boolean }) {
  return (
    <div className="fixed bottom-8 right-8 z-[100] flex items-center gap-3">
      <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/90 border border-primary/20 shadow-lg text-xs font-black text-primary">
        <Sparkles size={10} aria-hidden="true" /> {loading ? 'Opening…' : 'Ask AI'}
      </span>
      <button type="button" disabled={loading} aria-label="Toggle AI Assistant" aria-busy={loading} onClick={onOpen} className="w-16 h-16 rounded-full shadow-2xl bg-primary text-primary-foreground shadow-primary/30 flex items-center justify-center">
        <MessageSquare size={22} aria-hidden="true" />
      </button>
    </div>
  );
}

export function ClientOverlays() {
  const [decorations, setDecorations] = useState(false);
  const [chatRequested, setChatRequested] = useState(false);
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
      {chatRequested ? <GlobalErrorBoundary fallback={<div role="status" className="fixed bottom-8 right-8 z-[100] rounded-xl bg-background border border-primary/20 p-3 text-xs text-muted-foreground">Assistant unavailable. Refresh to try again.</div>}><Suspense fallback={<ChatLauncher loading />}><AIChatbox initialOpen /></Suspense></GlobalErrorBoundary> : <ChatLauncher onOpen={() => setChatRequested(true)} />}
    </>
  );
}
