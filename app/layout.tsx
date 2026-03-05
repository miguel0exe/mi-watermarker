import { Droplets, ExternalLink, Github, Globe, Layers, Linkedin } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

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

        <header className="bg-studio-surface/80 backdrop-blur-md border-b border-studio-border sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-brand-500 p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
                <Droplets size={20} fill="currentColor" />
              </div>
              <div className="font-bold text-xl tracking-tight">
                Watermarker <span className="text-brand-500">Studio</span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-studio-muted">
              <Link href="#editor" className="hover:text-brand-500 transition-colors">Editor</Link>
              <Link href="#ventajas" className="hover:text-brand-500 transition-colors">Ventajas</Link>
              <Link href="/batch" className="flex items-center gap-1 hover:text-brand-500 transition-colors">
                <Layers size={14} /> Lotes
                <span className="text-[8px] bg-brand-500 text-white font-bold px-1 rounded uppercase tracking-wider ml-1">Nuevo</span>
              </Link>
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

        <main className="grow w-full">
          {children}
        </main>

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
                <span className="font-bold text-sm uppercase tracking-widest text-studio-text">Herramientas</span>
                <Link href="/" className="text-sm text-studio-muted hover:text-brand-500 transition-colors">
                  Editor Online
                </Link>
                <Link href="/batch" className="text-sm text-studio-muted hover:text-brand-500 transition-colors flex items-center gap-2">
                  Procesamiento por Lotes
                  <span className="text-[9px] bg-brand-50 text-brand-600 font-bold px-1.5 py-0.5 rounded uppercase tracking-wider border border-brand-100">Nuevo</span>
                </Link>
              </div>

              <div className="flex flex-col items-center md:items-start gap-3">
                <span className="font-bold text-sm uppercase tracking-widest text-studio-text">Desarrollador</span>
                <a href="https://github.com/miguel0exe/mi-watermarker" target="_blank" rel="noopener noreferrer" className="text-sm text-studio-muted hover:text-studio-text transition-colors flex items-center gap-2">
                  <Github size={14} /> Código Fuente
                </a>
                <a href="https://linkedin.com/in/bymiguelmartinez" target="_blank" rel="noopener noreferrer" className="text-sm text-studio-muted hover:text-[#0A66C2] transition-colors flex items-center gap-2">
                  <Linkedin size={14} /> LinkedIn
                </a>
                <a href="https://emezero.dev" target="_blank" rel="noopener noreferrer" className="text-sm text-studio-muted hover:text-brand-500 transition-colors flex items-center gap-2">
                  <Globe size={14} /> Portafolio Web
                </a>
              </div>
            </div>

            <div className="border-t border-studio-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-studio-muted">
              <p>
                Hecho en CDMX por Miguel Ángel Martínez. © {new Date().getFullYear()} Watermarker Studio.
              </p>
              <div className="flex flex-wrap justify-center md:justify-end gap-6 items-center">
                <span className="hover:text-studio-text transition-colors cursor-help" title="Tus imágenes nunca abandonan tu navegador.">
                  Privacidad 100% Local
                </span>
                <span className="hidden md:inline text-studio-border">|</span>
                <a href="https://www.buymeacoffee.com/bigdeal" target="_blank" rel="noopener noreferrer" className="hover:text-brand-500 transition-colors font-bold flex items-center gap-1">
                  ☕ Invítame un café
                </a>
              </div>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}