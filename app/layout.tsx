import './globals.css';
import type { Metadata } from 'next';
import { Github, Droplets, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Watermarker Studio | Protege tus imágenes',
  description: 'Añade marcas de agua a tus fotos en segundos sin perder calidad.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="bg-studio-bg text-studio-text antialiased flex flex-col min-h-screen">

        {/* 🌟 NAVBAR PROFESIONAL */}
        <header className="bg-studio-surface/80 backdrop-blur-md border-b border-studio-border sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

            {/* Logo con Icono */}
            <a href="/" className="flex items-center gap-2 group">
              <div className="bg-brand-500 p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
                <Droplets size={20} fill="currentColor" />
              </div>
              <div className="font-bold text-xl tracking-tight">
                Watermarker <span className="text-brand-500">Studio</span>
              </div>
            </a>

            {/* Navegación Central */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-studio-muted">
              <a href="#editor" className="hover:text-brand-500 transition-colors">Editor</a>
              <a href="#ventajas" className="hover:text-brand-500 transition-colors">Ventajas</a>
              <a
                href="https://github.com/miguel0exe/mi-watermarker"
                target="_blank"
                className="flex items-center gap-1 hover:text-studio-text transition-colors border-l border-studio-border pl-8"
              >
                <Github size={16} />
                <span>Github</span>
                <ExternalLink size={12} className="opacity-50" />
              </a>
            </nav>

            {/* Acciones de Usuario */}
            <div className="flex items-center gap-4">
              <button
                className="bg-studio-text text-studio-surface px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition relative group cursor-not-allowed opacity-60"
                title="Próximamente"
              >
                Iniciar Sesión
                <span className="absolute -top-1.5 -right-1.5 bg-brand-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-tighter shadow-sm border border-white">
                  Soon
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Contenedor principal */}
        <main className="flex-grow w-full">
          {children}
        </main>

        {/* Footer Mejorado */}
        <footer className="bg-studio-surface border-t border-studio-border pt-16 pb-8 mt-auto">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
              <div className="col-span-1 md:col-span-1 text-center md:text-left">
                <div className="font-bold text-lg tracking-tight mb-4 flex items-center justify-center md:justify-start gap-2">
                  <Droplets size={18} className="text-brand-500" />
                  Watermarker <span className="text-brand-500">Studio</span>
                </div>
                <p className="text-sm text-studio-muted leading-relaxed">
                  Herramienta de nivel profesional para creadores que valoran su privacidad y su tiempo.
                  Todo el procesamiento ocurre localmente.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-start gap-3">
                <span className="font-bold text-sm uppercase tracking-widest text-studio-text">Producto</span>
                <a href="#editor" className="text-sm text-studio-muted hover:text-brand-500 transition-colors">Editor Online</a>
                <a href="#ventajas" className="text-sm text-studio-muted hover:text-brand-500 transition-colors">Características</a>
              </div>

              <div className="flex flex-col items-center md:items-start gap-3">
                <span className="font-bold text-sm uppercase tracking-widest text-studio-text">Desarrollo</span>
                <a href="#" className="text-sm text-studio-muted hover:text-brand-500 transition-colors flex items-center gap-2">
                  Documentación API <span className="text-[10px] bg-studio-bg px-1 rounded border border-studio-border">WIP</span>
                </a>
                <a href="#" className="text-sm text-studio-muted hover:text-brand-500 transition-colors">Changelog</a>
              </div>
            </div>

            <div className="border-t border-studio-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-studio-muted">
              <p>© {new Date().getFullYear()} Watermarker Studio. Todos los derechos reservados.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-studio-text transition-colors">Privacidad</a>
                <a href="#" className="hover:text-studio-text transition-colors">Términos de uso</a>
              </div>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}