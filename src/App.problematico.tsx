import React, { useState } from 'react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  if (currentPage === 'calendario') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              📅 CALENDÁRIO MÁGICO
            </h1>
            <button 
              onClick={() => setCurrentPage('home')}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              ← Voltar
            </button>
          </div>

          {/* Calendário Setembro 2025 */}
          <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-purple-100 mb-6 text-center">
              Setembro 2025
            </h2>
            
            {/* Dias da Semana */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((dia) => (
                <div key={dia} className="text-center text-purple-300 font-medium py-3 text-lg">
                  {dia}
                </div>
              ))}
            </div>
            
            {/* Grade do Calendário */}
            <div className="grid grid-cols-7 gap-2">
              {/* Primeira semana */}
              <div></div>
              {[1, 2, 3, 4, 5, 6].map(day => (
                <div key={day} className="aspect-square flex flex-col items-center justify-center p-2 rounded-lg bg-purple-800/30 hover:bg-purple-700/50 border border-purple-600/20 cursor-pointer transition-all duration-200">
                  <span className="text-purple-100 font-bold text-lg">{day}</span>
                  <span className="text-yellow-300 text-lg">ᚱ</span>
                </div>
              ))}
              
              {/* Segunda semana */}
              {[7, 8, 9, 10, 11, 12, 13].map(day => (
                <div key={day} className="aspect-square flex flex-col items-center justify-center p-2 rounded-lg bg-purple-800/30 hover:bg-purple-700/50 border border-purple-600/20 cursor-pointer transition-all duration-200">
                  <span className="text-purple-100 font-bold text-lg">{day}</span>
                  <span className="text-yellow-300 text-lg">ᚠ</span>
                </div>
              ))}
              
              {/* Terceira semana */}
              {[14, 15, 16, 17, 18, 19, 20].map(day => (
                <div key={day} className={`aspect-square flex flex-col items-center justify-center p-2 rounded-lg bg-purple-800/30 hover:bg-purple-700/50 border border-purple-600/20 cursor-pointer transition-all duration-200 ${day === 16 ? 'ring-2 ring-yellow-400' : ''}`}>
                  <span className="text-purple-100 font-bold text-lg">{day}</span>
                  <span className="text-yellow-300 text-lg">ᚦ</span>
                  {day === 16 && <span className="text-yellow-400 text-xs">☀️</span>}
                </div>
              ))}
              
              {/* Quarta semana */}
              {[21, 22, 23, 24, 25, 26, 27].map(day => (
                <div key={day} className="aspect-square flex flex-col items-center justify-center p-2 rounded-lg bg-purple-800/30 hover:bg-purple-700/50 border border-purple-600/20 cursor-pointer transition-all duration-200">
                  <span className="text-purple-100 font-bold text-lg">{day}</span>
                  <span className="text-yellow-300 text-lg">ᚨ</span>
                </div>
              ))}
              
              {/* Quinta semana */}
              {[28, 29, 30].map(day => (
                <div key={day} className="aspect-square flex flex-col items-center justify-center p-2 rounded-lg bg-purple-800/30 hover:bg-purple-700/50 border border-purple-600/20 cursor-pointer transition-all duration-200">
                  <span className="text-purple-100 font-bold text-lg">{day}</span>
                  <span className="text-yellow-300 text-lg">ᚲ</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Informações do Dia */}
          <div className="mt-6 bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
            <h3 className="text-xl font-bold text-purple-100 mb-4">
              Hoje - 16 de Setembro
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-purple-300 font-medium mb-2">🔮 Energia do Dia</h4>
                <p className="text-purple-100">Transformação e Renovação</p>
              </div>
              <div>
                <h4 className="text-purple-300 font-medium mb-2">🌙 Fase Lunar</h4>
                <p className="text-purple-100">Lua Crescente (66%)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentPage === 'hinos') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              🎵 HINOS ÓRFICOS
            </h1>
            <button 
              onClick={() => setCurrentPage('home')}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              ← Voltar
            </button>
          </div>

          {/* Lista de Hinos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { nome: 'Hécate', numero: 1, categoria: 'Divindades Ctônicas' },
              { nome: 'Prothyraia', numero: 2, categoria: 'Divindades Protetoras' },
              { nome: 'Noite', numero: 3, categoria: 'Divindades Primordiais' },
              { nome: 'Céu', numero: 4, categoria: 'Divindades Primordiais' },
              { nome: 'Éter', numero: 5, categoria: 'Elementos Primordiais' },
              { nome: 'Protogonos', numero: 6, categoria: 'Divindades Primordiais' }
            ].map((hino) => (
              <div key={hino.numero} className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-purple-100">{hino.nome}</h3>
                  <span className="text-purple-300 text-sm">#{hino.numero}</span>
                </div>
                <p className="text-purple-300 text-sm mb-4">{hino.categoria}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-purple-400">Incenso:</span>
                    <span className="text-purple-100">Mirra</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-400">Cor:</span>
                    <span className="text-purple-100">Violeta</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-400">Metal:</span>
                    <span className="text-purple-100">Prata</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Página Principal
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            ✨ AURORA SAGRADA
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
            terça-feira, 16 de setembro de 2025
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Sol */}
            <div className="bg-purple-800/40 rounded-lg p-6 border border-purple-600/30">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">☉</span>
                <div>
                  <h3 className="text-xl font-bold text-purple-100">Sol</h3>
                  <p className="text-purple-300">23° Virgem</p>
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
                  <p className="text-purple-300">28° Peixes - Crescente 66%</p>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => setCurrentPage('calendario')}
            className="bg-gradient-to-br from-purple-800/40 to-blue-800/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 text-left"
          >
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-xl font-bold text-purple-100 mb-2">Calendário Mágico</h3>
            <p className="text-purple-300">Navegue pelos dias e descubra energias e correspondências</p>
          </button>

          <button
            onClick={() => setCurrentPage('hinos')}
            className="bg-gradient-to-br from-purple-800/40 to-blue-800/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/50 transition-all duration-300 text-left"
          >
            <div className="text-4xl mb-4">🎵</div>
            <h3 className="text-xl font-bold text-purple-100 mb-2">Hinos Órficos</h3>
            <p className="text-purple-300">Coleção sagrada com correspondências rituais</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;

