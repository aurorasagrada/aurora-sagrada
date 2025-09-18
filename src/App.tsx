import React, { useState } from 'react';
import CalendarioMagico from './components/CalendarioMagico';
import HinosFuncionais from './components/HinosFuncionais';

function App() {
  const [activeMode, setActiveMode] = useState<'ritual' | 'calendario' | 'estudo' | 'hinos' | 'zodiacal'>('ritual');

  const renderActivePage = () => {
    switch (activeMode) {
      case 'calendario':
        return <CalendarioMagico />;
      case 'hinos':
        return <HinosFuncionais />;
      case 'ritual':
        return (
          <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                  🌟 AURORA SAGRADA
                </h1>
                <p className="text-purple-200 text-lg">Guia Astromágico em Tempo Real</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-purple-100 mb-4">✨ Céu Atual</h2>
                <p className="text-purple-200 mb-4">terça-feira, 16 de setembro de 2025</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h3 className="text-purple-300 font-medium mb-2 flex items-center gap-2">
                      ☉ Sol em Virgem
                    </h3>
                    <p className="text-purple-100 text-sm">
                      Foco na organização e perfeição. Tempo de análise detalhada e melhoria pessoal.
                    </p>
                  </div>
                  
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h3 className="text-purple-300 font-medium mb-2 flex items-center gap-2">
                      ☽ Lua em Peixes
                    </h3>
                    <p className="text-purple-100 text-sm">
                      Intuição elevada e sensibilidade emocional. Conexão com o inconsciente.
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <p className="text-purple-300 text-sm">
                    Clique em "Calendário" para ver informações astrológicas detalhadas de cada dia
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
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
                  Use o "Calendário" para ver informações astrológicas completas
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
      <header className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 backdrop-blur-sm border-b border-purple-500/30">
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
                onClick={() => setActiveMode('estudo')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeMode === 'estudo'
                    ? 'bg-green-600 text-white'
                    : 'bg-green-600/20 text-green-200 hover:bg-green-600/40'
                }`}
              >
                📚 Estudo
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
            </nav>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main>
        {renderActivePage()}
      </main>
    </div>
  );
}

export default App;

