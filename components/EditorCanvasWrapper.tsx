'use client';

import dynamic from 'next/dynamic';

const EditorCanvas = dynamic(() => import('@/components/EditorCanvas'), {
  ssr: false,
  loading: () => <div className="h-96 flex items-center justify-center text-studio-muted">Cargando editor...</div>
});

export function EditorCanvasWrapper() {
  return <EditorCanvas />;
}
