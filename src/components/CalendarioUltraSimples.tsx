import React from 'react';

const CalendarioUltraSimples: React.FC = () => {
  // Dados estáticos para setembro 2025
  const diasSetembro = [
    null, 1, 2, 3, 4, 5, 6,
    7, 8, 9, 10, 11, 12, 13,
    14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25, 26, 27,
    28, 29, 30, null, null, null, null
  ];

  return (
    <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
      {/* Cabeçalho */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-purple-100 mb-2">
          Setembro 2025
        </h2>
        <p className="text-purple-300">Calendário Astromágico</p>
      </div>
      
      {/* Dias da Semana */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((dia) => (
          <div key={dia} className="text-center text-purple-300 font-medium py-2">
            {dia}
          </div>
        ))}
      </div>
      
      {/* Grade do Calendário */}
      <div className="grid grid-cols-7 gap-1 mb-6">
        {diasSetembro.map((dia, index) => (
          <div
            key={index}
            className={`
              aspect-square flex flex-col items-center justify-center p-1 rounded-lg
              ${dia ? 'bg-purple-800/30 hover:bg-purple-700/40 border border-purple-600/20 cursor-pointer' : ''}
              ${dia === 11 ? 'ring-2 ring-yellow-400' : ''}
              transition-all duration-200
            `}
          >
            {dia && (
              <>
                <span className="text-purple-100 font-medium text-sm">{dia}</span>
                <div className="flex items-center gap-1 mt-1">
                  {dia % 7 === 0 && <span className="text-blue-300 text-xs">🌙</span>}
                  {dia % 5 === 0 && <span className="text-yellow-300 text-xs">⭐</span>}
                  {dia === 11 && <span className="text-yellow-400 text-xs">☀️</span>}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      
      {/* Informações do Dia Atual */}
      <div className="bg-purple-800/40 rounded-lg p-4 border border-purple-500/30">
        <h3 className="text-lg font-bold text-purple-100 mb-3">
          Hoje - 11 de Setembro
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="text-purple-300 font-medium mb-2">🔮 Energia do Dia</h4>
            <p className="text-purple-100">Transformação e Renovação</p>
          </div>
          
          <div>
            <h4 className="text-purple-300 font-medium mb-2">🌙 Fase Lunar</h4>
            <p className="text-purple-100">Lua Crescente (66%)</p>
          </div>
          
          <div>
            <h4 className="text-purple-300 font-medium mb-2">⭐ Favorável Para</h4>
            <p className="text-purple-100">Novos projetos, criatividade, estudos</p>
          </div>
          
          <div>
            <h4 className="text-purple-300 font-medium mb-2">⚠️ Evitar</h4>
            <p className="text-purple-100">Decisões impulsivas, conflitos</p>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-purple-600/30">
          <h4 className="text-purple-300 font-medium mb-2">🌿 Correspondências</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex justify-between">
              <span className="text-purple-400">Erva:</span>
              <span className="text-purple-100">Lavanda</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400">Cristal:</span>
              <span className="text-purple-100">Ametista</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400">Cor:</span>
              <span className="text-purple-100">Violeta</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400">Incenso:</span>
              <span className="text-purple-100">Sândalo</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Legenda */}
      <div className="mt-4 text-xs text-purple-300 space-y-1">
        <div className="flex items-center gap-2">
          <span>🌙</span>
          <span>Energia Lunar Especial</span>
        </div>
        <div className="flex items-center gap-2">
          <span>⭐</span>
          <span>Dia de Poder Mágico</span>
        </div>
        <div className="flex items-center gap-2">
          <span>☀️</span>
          <span>Hoje</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarioUltraSimples;

