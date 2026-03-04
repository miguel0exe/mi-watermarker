"use client";

import dynamic from 'next/dynamic';

const EditorCanvas = dynamic(() => import('@/components/EditorCanvas'), {
  ssr: false,
});

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center">

      {/* Sección Principal Limpia */}
      <section id="editor" className="w-full max-w-6xl mx-auto px-6 pt-16 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-studio-text mb-4">
          Protege tus imágenes <br className="hidden md:block" />
          <span className="text-brand-500">en cuestión de segundos</span>
        </h1>
        <p className="text-lg text-studio-muted max-w-2xl mx-auto mb-10">
          Herramienta profesional, rápida y 100% privada.
        </p>

        {/* Editor sin sombras exageradas ni luces raras */}
        <div className="bg-studio-surface p-4 md:p-6 rounded-2xl shadow-lg border border-studio-border w-full max-w-4xl mx-auto">
          <EditorCanvas />
        </div>
      </section>

      {/* Sección Ventajas Monocromática (Elegante) */}
      <section id="ventajas" className="w-full bg-studio-surface border-y border-studio-border py-16 mt-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-studio-text mb-3">Diseñado para creadores</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

            <div className="p-6 rounded-2xl bg-studio-bg border border-studio-border hover:border-brand-100 transition-colors">
              <div className="w-12 h-12 bg-brand-50 text-brand-500 rounded-xl flex items-center justify-center text-xl mx-auto mb-4 border border-brand-100 shadow-sm">⚡</div>
              <h3 className="font-bold text-lg mb-2 text-studio-text">Ultra Rápido</h3>
              <p className="text-studio-muted text-sm">Todo carga al instante desde tu navegador.</p>
            </div>

            <div className="p-6 rounded-2xl bg-studio-bg border border-studio-border hover:border-brand-100 transition-colors">
              <div className="w-12 h-12 bg-brand-50 text-brand-500 rounded-xl flex items-center justify-center text-xl mx-auto mb-4 border border-brand-100 shadow-sm">🔒</div>
              <h3 className="font-bold text-lg mb-2 text-studio-text">100% Privado</h3>
              <p className="text-studio-muted text-sm">Tus fotos no se suben a ningún servidor.</p>
            </div>

            <div className="p-6 rounded-2xl bg-studio-bg border border-studio-border hover:border-brand-100 transition-colors">
              <div className="w-12 h-12 bg-brand-50 text-brand-500 rounded-xl flex items-center justify-center text-xl mx-auto mb-4 border border-brand-100 shadow-sm">✨</div>
              <h3 className="font-bold text-lg mb-2 text-studio-text">Alta Resolución</h3>
              <p className="text-studio-muted text-sm">Descarga sin compresión ni pérdida de calidad.</p>
            </div>

          </div>
        </div>
      </section>

      {/* ☕ SECCIÓN DE APOYO (Donativos) */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-brand-50 border border-brand-100 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          {/* Decoración sutil */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-500/5 rounded-full blur-3xl"></div>

          <div className="text-center md:text-left relative z-10">
            <h3 className="text-2xl font-bold text-studio-text mb-2 flex items-center justify-center md:justify-start gap-2">
              <span>☕</span> ¿Te ha sido útil?
            </h3>
            <p className="text-studio-muted max-w-sm">
              Watermarker Studio es un proyecto de código abierto. Tu apoyo ayuda a mantener los servidores y a seguir desarrollando nuevas funciones.
            </p>
          </div>

          <a
            href="https://buymeacoffee.com/bigdeal"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-studio-text text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-studio-text/10 group"
          >
            <span>Invítame un café</span>
            <span className="group-hover:rotate-12 transition-transform">🚀</span>
          </a>
        </div>
      </section>

    </div>
  );
}