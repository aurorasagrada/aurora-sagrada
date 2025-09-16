import React, { useState } from 'react';
import { Calendar, BookOpen, Sparkles, Music, Star } from 'lucide-react';

// Importar apenas componentes que funcionam
import CalendarioSimples from './pages/CalendarioSimples';
import HinosBasico from './pages/HinosBasico';

type AppMode = 'ritual' | 'calendario' | 'hinos' | 'zodiacal';

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<AppMode>('ritual');

  const renderActivePage = () => {
    switch (activeMode) {
      case 'calendario':
        return <CalendarioSimples />;
      case 'hinos':
        return <HinosBasico />;
      case 'zodiacal':
        return (
          <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                MAGIA ZODIACAL
              </h1>
              <p className="text-purple-200 text-lg">
                Sistema de magia zodiacal em desenvolvimento...
              </p>
            </div>
          </div>
        );
      default:
        return (
          <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <div className="text-center mb-8">
                <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                  AURORA SAGRADA
                </h1>
                <p className="text-purple-200 text-xl max-w-3xl mx-auto">
                  Guia Astromágico em Tempo Real
                </p>
              </div>

              {/* Céu Atual */}
              <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-8 mb-8">
                <h2 className="text-3xl font-bold text-purple-100 mb-6 text-center">
                  Céu Atual
                </h2>
                <p className="text-purple-300 text-center mb-6">
                  quinta-feira, 11 de setembro de 2025
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Sol */}
                  <div className="bg-purple-800/40 rounded-lg p-6 border border-purple-600/30">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">☉</span>
                      <div>
                        <h3 className="text-xl font-bold text-purple-100">Sol</h3>
                        <p className="text-purple-300">18° Virgem</p>
                      </div>
                    </div>
                    <p className="text-purple-200 leading-relaxed">
                      Foco na organização e perfeição. Tempo de análise detalhada e melhoria pessoal.
                    </p>
                  </div>

                  {/* Lua */}
                  <div className="bg-purple-800/40 rounded-lg p-6 border border-purple-600/30">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">☽</span>
                      <div>
                        <h3 className="text-xl font-bold text-purple-100">Lua</h3>
                        <p className="text-purple-300">23° Peixes - Crescente 66%</p>
                      </div>
                    </div>
                    <p className="text-purple-200 leading-relaxed">
                      Intuição elevada e sensibilidade emocional. Conexão com o inconsciente.
                    </p>
                  </div>
                </div>

                {/* Eleições Mágicas */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {[
                    { nome: 'Amor', valor: 75, status: 'Favorável' },
                    { nome: 'Trabalho', valor: 60, status: 'Neutro' },
                    { nome: 'Beleza', valor: 85, status: 'Excelente' },
                    { nome: 'Prosperidade', valor: 45, status: 'Desfavorável' },
                    { nome: 'Justiça', valor: 70, status: 'Favorável' },
                    { nome: 'Contato Espiritual', valor: 90, status: 'Excelente' }
                  ].map((eleicao) => (
                    <div key={eleicao.nome} className="bg-purple-800/30 rounded-lg p-4 text-center">
                      <h4 className="text-purple-300 font-medium mb-2">{eleicao.nome}</h4>
                      <div className="text-2xl font-bold text-purple-100 mb-1">{eleicao.valor}%</div>
                      <div className={`text-xs px-2 py-1 rounded ${
                        eleicao.status === 'Excelente' ? 'bg-green-600/30 text-green-300' :
                        eleicao.status === 'Favorável' ? 'bg-blue-600/30 text-blue-300' :
                        eleicao.status === 'Neutro' ? 'bg-yellow-600/30 text-yellow-300' :
                        'bg-red-600/30 text-red-300'
                      }`}>
                        {eleicao.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ações Rápidas */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <button
                  onClick={() => setActiveMode('calendario')}
                  className="bg-gradient-to-br from-purple-800/40 to-blue-800/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 text-left"
                >
                  <Calendar className="w-8 h-8 text-purple-400 mb-4" />
                  <h3 className="text-xl font-bold text-purple-100 mb-2">Calendário Mágico</h3>
                  <p className="text-purple-300">Navegue pelos dias e descubra energias e correspondências</p>
                </button>

                <button
                  onClick={() => setActiveMode('hinos')}
                  className="bg-gradient-to-br from-purple-800/40 to-blue-800/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 text-left"
                >
                  <Music className="w-8 h-8 text-purple-400 mb-4" />
                  <h3 className="text-xl font-bold text-purple-100 mb-2">Hinos Órficos</h3>
                  <p className="text-purple-300">Coleção sagrada com correspondências rituais</p>
                </button>

                <button
                  onClick={() => setActiveMode('zodiacal')}
                  className="bg-gradient-to-br from-purple-800/40 to-blue-800/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 text-left"
                >
                  <Star className="w-8 h-8 text-purple-400 mb-4" />
                  <h3 className="text-xl font-bold text-purple-100 mb-2">Magia Zodiacal</h3>
                  <p className="text-purple-300">Sistema tradicional de decanos e correspondências</p>
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navegação Superior */}
      <nav className="bg-purple-900/50 backdrop-blur-sm border-b border-purple-500/30 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            <span className="text-xl font-bold text-purple-100">Aurora Sagrada</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveMode('ritual')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeMode === 'ritual' 
                  ? 'bg-purple-600 text-white' 
                  : 'text-purple-300 hover:text-purple-100'
              }`}
            >
              Ritual
            </button>
            <button
              onClick={() => setActiveMode('calendario')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeMode === 'calendario' 
                  ? 'bg-purple-600 text-white' 
                  : 'text-purple-300 hover:text-purple-100'
              }`}
            >
              Calendário
            </button>
            <button
              onClick={() => setActiveMode('hinos')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeMode === 'hinos' 
                  ? 'bg-purple-600 text-white' 
                  : 'text-purple-300 hover:text-purple-100'
              }`}
            >
              Hinos
            </button>
            <button
              onClick={() => setActiveMode('zodiacal')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeMode === 'zodiacal' 
                  ? 'bg-purple-600 text-white' 
                  : 'text-purple-300 hover:text-purple-100'
              }`}
            >
              Zodiacal
            </button>
          </div>
        </div>
      </nav>

      {/* Conteúdo Principal */}
      {renderActivePage()}
    </div>
  );
};

export default App;

