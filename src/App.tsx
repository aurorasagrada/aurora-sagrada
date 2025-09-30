import React, { useState } from 'react';
import CalendarioPage from './pages/CalendarioPage';
import HinosPage from './pages/HinosPage';
import ZodiacalPage from './pages/ZodiacalPage';
import TarotPage from './pages/TarotPage';
import DeusasPage from './pages/DeusasPage';
import RunasPage from './pages/RunasPage';
import HorasPage from './pages/HorasPage';
import AlertasPage from './pages/AlertasPage';
import AsteroidesPage from './pages/AsteroidesPage';
import EstrelasPage from './pages/EstrelasPage';
import PartesPage from './pages/PartesPage';
import ConfigPage from './pages/ConfigPage';
import RitualPage from './pages/RitualPage';
import PerformanceMonitor from './components/PerformanceMonitor';

function App() {
  const [activeMode, setActiveMode] = useState<'ritual' | 'calendario' | 'estudo' | 'hinos' | 'zodiacal' | 'tarot' | 'deusas' | 'runas' | 'horas' | 'alertas' | 'asteroides' | 'estrelas' | 'partes' | 'config'>('ritual');
  const [showPerformanceMonitor, setShowPerformanceMonitor] = useState(false);

  const renderActivePage = () => {
    switch (activeMode) {
      case 'calendario':
        return <CalendarioPage />;
      case 'hinos':
        return <HinosPage />;
      case 'zodiacal':
        return <ZodiacalPage />;
      case 'tarot':
        return <TarotPage />;
      case 'deusas':
        return <DeusasPage />;
      case 'runas':
        return <RunasPage />;
      case 'horas':
        return <HorasPage />;
      case 'alertas':
        return <AlertasPage />;
      case 'asteroides':
        return <AsteroidesPage />;
      case 'estrelas':
        return <EstrelasPage />;
      case 'partes':
        return <PartesPage />;
      case 'config':
        return <ConfigPage />;
      case 'ritual':
        return <RitualPage />;
      default:
        return (
          <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                  🌟 AURORA SAGRADA
                </h1>
                <p className="text-purple-200 text-lg mb-8">Funcionalidade em desenvolvimento</p>
                <p className="text-purple-300">
                  Navegue pelas outras seções para explorar os recursos já disponíveis.
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header de Navegação */}
      <header className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 backdrop-blur-sm border-b border-purple-500/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                🌟 AURORA SAGRADA
              </div>
            </div>
            
            <nav className="flex space-x-2">
              <button
                onClick={() => setActiveMode('ritual')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'ritual'
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-600/20 text-purple-200 hover:bg-purple-600/40'
                }`}
              >
                ⚡ Ritual
              </button>
              
              <button
                onClick={() => setActiveMode('calendario')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'calendario'
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-600/20 text-blue-200 hover:bg-blue-600/40'
                }`}
              >
                📅 Calendário
              </button>

              <button
                onClick={() => setActiveMode('hinos')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'hinos'
                    ? 'bg-yellow-600 text-white'
                    : 'bg-yellow-600/20 text-yellow-200 hover:bg-yellow-600/40'
                }`}
              >
                🎵 Hinos
              </button>
              
              <button
                onClick={() => setActiveMode('zodiacal')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'zodiacal'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-600/20 text-indigo-200 hover:bg-indigo-600/40'
                }`}
              >
                ⭐ Zodiacal
              </button>

              <button
                onClick={() => setActiveMode('tarot')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'tarot'
                    ? 'bg-pink-600 text-white'
                    : 'bg-pink-600/20 text-pink-200 hover:bg-pink-600/40'
                }`}
              >
                🔮 Tarot
              </button>

              <button
                onClick={() => setActiveMode('deusas')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'deusas'
                    ? 'bg-rose-600 text-white'
                    : 'bg-rose-600/20 text-rose-200 hover:bg-rose-600/40'
                }`}
              >
                👑 Deusas
              </button>

              <button
                onClick={() => setActiveMode('runas')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'runas'
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-600/20 text-amber-200 hover:bg-amber-600/40'
                }`}
              >
                ᚱ Runas
              </button>

              <button
                onClick={() => setActiveMode('horas')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'horas'
                    ? 'bg-teal-600 text-white'
                    : 'bg-teal-600/20 text-teal-200 hover:bg-teal-600/40'
                }`}
              >
                🕐 Horas
              </button>

              <button
                onClick={() => setActiveMode('alertas')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'alertas'
                    ? 'bg-red-600 text-white'
                    : 'bg-red-600/20 text-red-200 hover:bg-red-600/40'
                }`}
              >
                🔔 Alertas
              </button>

              <button
                onClick={() => setActiveMode('asteroides')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'asteroides'
                    ? 'bg-cyan-600 text-white'
                    : 'bg-cyan-600/20 text-cyan-200 hover:bg-cyan-600/40'
                }`}
              >
                🪨 Asteroides
              </button>

              <button
                onClick={() => setActiveMode('estrelas')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'estrelas'
                    ? 'bg-yellow-600 text-white'
                    : 'bg-yellow-600/20 text-yellow-200 hover:bg-yellow-600/40'
                }`}
              >
                ⭐ Estrelas
              </button>

              <button
                onClick={() => setActiveMode('partes')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'partes'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-indigo-600/20 text-indigo-200 hover:bg-indigo-600/40'
                }`}
              >
                🧮 Partes
              </button>

              <button
                onClick={() => setActiveMode('config')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'config'
                    ? 'bg-gray-600 text-white'
                    : 'bg-gray-600/20 text-gray-200 hover:bg-gray-600/40'
                }`}
              >
                ⚙️ Config
              </button>

              <button
                onClick={() => setActiveMode('estudo')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'estudo'
                    ? 'bg-green-600 text-white'
                    : 'bg-green-600/20 text-green-200 hover:bg-green-600/40'
                }`}
              >
                📚 Estudo
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main>
        {renderActivePage()}
      </main>

      {/* Monitor de Performance */}
      <PerformanceMonitor 
        visible={showPerformanceMonitor}
        onToggle={() => setShowPerformanceMonitor(!showPerformanceMonitor)}
      />
    </div>
  );
}

export default App;
