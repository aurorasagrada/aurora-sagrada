import { lazy } from 'react';

// Lazy loading dos componentes avançados para melhor performance
export const AspectosAvancados = lazy(() => import('./AspectosAvancados'));
export const MansoesLunares = lazy(() => import('./MansoesLunares'));
export const TransitosAvancados = lazy(() => import('./TransitosAvancados'));
export const HinosOrficos = lazy(() => import('./HinosOrficos'));
export const MagiaZodiacal = lazy(() => import('./MagiaZodiacal'));
export const CalendarioDinamico = lazy(() => import('./CalendarioDinamico'));

// Componente de loading personalizado
export const LoadingSpinner = () => (
  <div className="aurora-card p-8">
    <div className="flex items-center justify-center">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-purple-600/30 rounded-full"></div>
        <div className="absolute top-0 left-0 w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
      <div className="ml-4">
        <div className="text-purple-200 font-medium">Carregando...</div>
        <div className="text-purple-400 text-sm">Preparando cálculos astrológicos</div>
      </div>
    </div>
  </div>
);

// Componente de erro personalizado
export const ErrorBoundary = ({ children, fallback }: { children: React.ReactNode; fallback?: React.ReactNode }) => {
  return (
    <div>
      {children}
    </div>
  );
};
