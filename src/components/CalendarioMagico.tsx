import React, { useState } from 'react';

const CalendarioMagico: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [currentMonth, setCurrentMonth] = useState(8); // Setembro (0-indexed)

  const monthName = 'Setembro 2025';
  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  // Dados estáticos para setembro 2025
  const daysData = [
    { day: 1, deusa: 'Hécate', runa: 'ᚠ', energia: 'Transformação', fase: '🌑 Nova', signo: '♍ Virgem' },
    { day: 2, deusa: 'Diana', runa: 'ᚢ', energia: 'Caça', fase: '🌑 Nova', signo: '♍ Virgem' },
    { day: 3, deusa: 'Ísis', runa: 'ᚦ', energia: 'Magia', fase: '🌑 Nova', signo: '♍ Virgem' },
    { day: 4, deusa: 'Afrodite', runa: 'ᚨ', energia: 'Amor', fase: '🌑 Nova', signo: '♍ Virgem' },
    { day: 5, deusa: 'Atena', runa: 'ᚱ', energia: 'Sabedoria', fase: '🌑 Nova', signo: '♍ Virgem' },
    { day: 6, deusa: 'Artemis', runa: 'ᚲ', energia: 'Proteção', fase: '🌑 Nova', signo: '♍ Virgem' },
    { day: 7, deusa: 'Perséfone', runa: 'ᚷ', energia: 'Mistério', fase: '🌑 Nova', signo: '♍ Virgem' },
    { day: 8, deusa: 'Deméter', runa: 'ᚹ', energia: 'Colheita', fase: '🌓 Crescente', signo: '♍ Virgem' },
    { day: 9, deusa: 'Hera', runa: 'ᚺ', energia: 'União', fase: '🌓 Crescente', signo: '♍ Virgem' },
    { day: 10, deusa: 'Freya', runa: 'ᚾ', energia: 'Fertilidade', fase: '🌓 Crescente', signo: '♍ Virgem' },
    { day: 11, deusa: 'Brigid', runa: 'ᛁ', energia: 'Criatividade', fase: '🌓 Crescente', signo: '♍ Virgem' },
    { day: 12, deusa: 'Morrigan', runa: 'ᛃ', energia: 'Guerra', fase: '🌓 Crescente', signo: '♍ Virgem' },
    { day: 13, deusa: 'Kali', runa: 'ᛇ', energia: 'Destruição', fase: '🌓 Crescente', signo: '♍ Virgem' },
    { day: 14, deusa: 'Lakshmi', runa: 'ᛈ', energia: 'Prosperidade', fase: '🌓 Crescente', signo: '♍ Virgem' },
    { day: 15, deusa: 'Saraswati', runa: 'ᛉ', energia: 'Conhecimento', fase: '🌕 Cheia', signo: '♍ Virgem' },
    { day: 16, deusa: 'Durga', runa: 'ᛊ', energia: 'Força', fase: '🌕 Cheia', signo: '♍ Virgem' },
    { day: 17, deusa: 'Quan Yin', runa: 'ᛏ', energia: 'Compaixão', fase: '🌕 Cheia', signo: '♍ Virgem' },
    { day: 18, deusa: 'Tara', runa: 'ᛒ', energia: 'Libertação', fase: '🌕 Cheia', signo: '♍ Virgem' },
    { day: 19, deusa: 'Inanna', runa: 'ᛖ', energia: 'Descida', fase: '🌕 Cheia', signo: '♍ Virgem' },
    { day: 20, deusa: 'Ishtar', runa: 'ᛗ', energia: 'Paixão', fase: '🌕 Cheia', signo: '♍ Virgem' },
    { day: 21, deusa: 'Sekhmet', runa: 'ᛚ', energia: 'Cura', fase: '🌕 Cheia', signo: '♍ Virgem' },
    { day: 22, deusa: 'Bastet', runa: 'ᛜ', energia: 'Alegria', fase: '🌕 Cheia', signo: '♍ Virgem' },
    { day: 23, deusa: 'Maat', runa: 'ᛞ', energia: 'Justiça', fase: '🌗 Minguante', signo: '♎ Libra' },
    { day: 24, deusa: 'Nut', runa: 'ᛟ', energia: 'Céu', fase: '🌗 Minguante', signo: '♎ Libra' },
    { day: 25, deusa: 'Hathor', runa: 'ᚠ', energia: 'Música', fase: '🌗 Minguante', signo: '♎ Libra' },
    { day: 26, deusa: 'Neith', runa: 'ᚢ', energia: 'Tecelagem', fase: '🌗 Minguante', signo: '♎ Libra' },
    { day: 27, deusa: 'Selene', runa: 'ᚦ', energia: 'Lua', fase: '🌗 Minguante', signo: '♎ Libra' },
    { day: 28, deusa: 'Luna', runa: 'ᚨ', energia: 'Ciclos', fase: '🌗 Minguante', signo: '♎ Libra' },
    { day: 29, deusa: 'Ceres', runa: 'ᚱ', energia: 'Grãos', fase: '🌗 Minguante', signo: '♎ Libra' },
    { day: 30, deusa: 'Vesta', runa: 'ᚲ', energia: 'Lar', fase: '🌗 Minguante', signo: '♎ Libra' }
  ];

  const getDayData = (day: number) => {
    return daysData.find(d => d.day === day) || daysData[0];
  };

  const renderCalendar = () => {
    const days = [];
    
    // Setembro 2025 começa numa segunda-feira (dia 1)
    const firstDayOfWeek = 1; // Segunda-feira
    
    // Adicionar células vazias para os dias antes do início do mês
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(
        <div key={`empty-${i}`} className="h-16 border border-purple-700/20"></div>
      );
    }
    
    // Adicionar os dias do mês
    for (let day = 1; day <= 30; day++) {
      const dayData = getDayData(day);
      const isToday = day === 18; // Hoje é 18 de setembro
      const isSelected = selectedDay === day;
      
      days.push(
        <div
          key={day}
          onClick={() => setSelectedDay(day)}
          className={`h-16 border border-purple-700/30 flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-purple-600/20 ${
            isToday ? 'bg-yellow-600/30 border-yellow-400 ring-2 ring-yellow-400/50' :
            isSelected ? 'bg-purple-600/40 border-purple-400' :
            'hover:border-purple-400/50'
          }`}
        >
          <span className="text-purple-100 text-sm font-bold">{day}</span>
          <span className="text-purple-300 text-xs">{dayData.runa}</span>
        </div>
      );
    }
    
    return days;
  };

  const selectedDayData = selectedDay ? getDayData(selectedDay) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            📅 CALENDÁRIO ASTROMÁGICO
          </h1>
          <p className="text-purple-200 text-lg">Energias Diárias • Deusas • Runas • Fases Lunares</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Calendário */}
          <div className="xl:col-span-3">
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
              {/* Header do Mês */}
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-purple-100">{monthName}</h2>
              </div>

              {/* Cabeçalho dos Dias da Semana */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {dayNames.map(day => (
                  <div key={day} className="h-8 flex items-center justify-center">
                    <span className="text-purple-300 text-sm font-bold">{day}</span>
                  </div>
                ))}
              </div>

              {/* Grade do Calendário */}
              <div className="grid grid-cols-7 gap-2 mb-6">
                {renderCalendar()}
              </div>

              {/* Legenda */}
              <div className="flex flex-wrap gap-4 text-sm justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-600/30 border border-yellow-400 rounded"></div>
                  <span className="text-purple-300">Hoje (18)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-600/40 border border-purple-400 rounded"></div>
                  <span className="text-purple-300">Selecionado</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-300">ᚱ Runas Diárias</span>
                </div>
              </div>
            </div>
          </div>

          {/* Painel de Informações */}
          <div className="xl:col-span-1">
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 sticky top-4">
              {selectedDayData ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-purple-100 mb-2">
                      Dia {selectedDayData.day}
                    </h3>
                    <p className="text-purple-300">{monthName}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2 flex items-center gap-2">
                        👑 Deusa do Dia
                      </h4>
                      <p className="text-purple-100 text-lg font-bold">{selectedDayData.deusa}</p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">⚡ Energia</h4>
                      <p className="text-purple-100">{selectedDayData.energia}</p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">🌙 Fase Lunar</h4>
                      <p className="text-purple-100">{selectedDayData.fase}</p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">⭐ Signo Solar</h4>
                      <p className="text-purple-100">{selectedDayData.signo}</p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">ᚱ Runa do Dia</h4>
                      <p className="text-purple-100 text-3xl text-center">{selectedDayData.runa}</p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">🙏 Invocação</h4>
                      <p className="text-purple-100 text-sm italic leading-relaxed">
                        "Invoco {selectedDayData.deusa}, que sua energia de {selectedDayData.energia.toLowerCase()} 
                        me guie neste dia sagrado. Que a sabedoria ancestral ilumine meu caminho."
                      </p>
                    </div>

                    <div className="bg-green-800/40 rounded-lg p-4">
                      <h4 className="text-green-300 font-bold mb-2">✅ Favorável Hoje</h4>
                      <ul className="text-green-100 text-sm space-y-1">
                        <li>• Rituais de {selectedDayData.energia.toLowerCase()}</li>
                        <li>• Meditação com {selectedDayData.deusa}</li>
                        <li>• Trabalhos com a runa {selectedDayData.runa}</li>
                      </ul>
                    </div>

                    <div className="bg-blue-800/40 rounded-lg p-4">
                      <h4 className="text-blue-300 font-bold mb-2">🔮 Correspondências</h4>
                      <div className="text-blue-100 text-sm space-y-1">
                        <p><span className="text-blue-400">Elemento:</span> Terra/Ar</p>
                        <p><span className="text-blue-400">Cor:</span> Violeta e Dourado</p>
                        <p><span className="text-blue-400">Cristal:</span> Ametista</p>
                        <p><span className="text-blue-400">Erva:</span> Lavanda</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <h3 className="text-xl font-bold text-purple-100 mb-4">
                    📅 Selecione um Dia
                  </h3>
                  <p className="text-purple-300 mb-4">
                    Clique em qualquer dia do calendário para ver:
                  </p>
                  <ul className="text-purple-400 text-sm space-y-2">
                    <li>👑 Deusa regente do dia</li>
                    <li>⚡ Energia predominante</li>
                    <li>🌙 Fase lunar atual</li>
                    <li>⭐ Signo solar</li>
                    <li>ᚱ Runa correspondente</li>
                    <li>🙏 Invocação personalizada</li>
                    <li>✅ Atividades favoráveis</li>
                    <li>🔮 Correspondências mágicas</li>
                  </ul>
                  
                  <div className="mt-6 p-4 bg-yellow-800/20 rounded-lg">
                    <p className="text-yellow-300 text-sm">
                      💡 <strong>Hoje é dia 18</strong> - Dia de Tara, energia de Libertação
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarioMagico;

