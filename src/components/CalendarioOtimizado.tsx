import React, { useState, useMemo } from 'react';

interface DayInfo {
  date: number;
  goddess: string;
  moonPhase: string;
  sunSign: string;
  rune: string;
  energy: string;
  color: string;
  herb: string;
  crystal: string;
  invocation: string;
  isToday: boolean;
  isSpecial: boolean;
}

const CalendarioOtimizado: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<DayInfo | null>(null);

  // Dados pré-definidos para evitar cálculos complexos
  const goddesses = [
    'Hécate', 'Ártemis', 'Afrodite', 'Atena', 'Deméter', 'Perséfone', 'Hera',
    'Ísis', 'Bastet', 'Sekhmet', 'Hathor', 'Maat', 'Nut', 'Brigid',
    'Morrigan', 'Danu', 'Freya', 'Frigg', 'Hel', 'Skadi', 'Idunn',
    'Kali', 'Durga', 'Lakshmi', 'Saraswati', 'Parvati', 'Ganga', 'Tara',
    'Quan Yin', 'Chang\'e', 'Amaterasu'
  ];

  const runes = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ', 'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ'];
  const energies = ['Transformação', 'Criatividade', 'Proteção', 'Amor', 'Prosperidade', 'Sabedoria', 'Cura', 'Intuição'];
  const colors = ['Violeta', 'Dourado', 'Verde', 'Rosa', 'Azul', 'Vermelho', 'Branco', 'Prateado'];
  const herbs = ['Lavanda', 'Sálvia', 'Alecrim', 'Manjericão', 'Artemísia', 'Jasmim', 'Rosa', 'Camomila'];
  const crystals = ['Ametista', 'Quartzo Rosa', 'Citrino', 'Obsidiana', 'Selenita', 'Labradorita', 'Moonstone', 'Amazonita'];
  const moonPhases = ['Nova', 'Crescente', 'Cheia', 'Minguante'];

  // Gerar dados do calendário de forma otimizada
  const calendarData = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    
    const days: DayInfo[] = [];
    
    for (let day = 1; day <= daysInMonth; day++) {
      const goddess = goddesses[day % goddesses.length];
      const energy = energies[day % energies.length];
      
      days.push({
        date: day,
        goddess,
        moonPhase: moonPhases[Math.floor(day / 7) % moonPhases.length],
        sunSign: month < 3 ? 'Peixes' : month < 6 ? 'Gêmeos' : month < 9 ? 'Virgem' : 'Sagitário',
        rune: runes[day % runes.length],
        energy,
        color: colors[day % colors.length],
        herb: herbs[day % herbs.length],
        crystal: crystals[day % crystals.length],
        invocation: `Ó ${goddess}, abençoa este dia com a energia de ${energy.toLowerCase()}.`,
        isToday: day === today.getDate() && month === today.getMonth() && year === today.getFullYear(),
        isSpecial: day % 5 === 0
      });
    }
    
    return days;
  }, [currentDate]);

  const changeMonth = (direction: number) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentDate(newDate);
    setSelectedDay(null);
  };

  const selectDay = (dayInfo: DayInfo) => {
    setSelectedDay(dayInfo);
  };

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  // Calcular dias vazios no início do mês
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const startingDayOfWeek = firstDayOfMonth.getDay();
  const emptyDays = Array(startingDayOfWeek).fill(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            📅 CALENDÁRIO ASTROLÓGICO
          </h1>
          <p className="text-purple-200 text-lg">
            Navegue pelos dias e descubra as energias cósmicas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendário Principal */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
              {/* Controles do Calendário */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => changeMonth(-1)}
                  className="p-3 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 transition-colors text-purple-100"
                >
                  ←
                </button>
                
                <h2 className="text-2xl font-bold text-purple-100">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                
                <button
                  onClick={() => changeMonth(1)}
                  className="p-3 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 transition-colors text-purple-100"
                >
                  →
                </button>
              </div>
              
              {/* Cabeçalho dos Dias da Semana */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {weekDays.map((day) => (
                  <div key={day} className="text-center text-purple-300 font-medium py-3 text-lg">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Grade do Calendário */}
              <div className="grid grid-cols-7 gap-2">
                {/* Dias vazios */}
                {emptyDays.map((_, index) => (
                  <div key={`empty-${index}`} className="aspect-square"></div>
                ))}
                
                {/* Dias do mês */}
                {calendarData.map((dayInfo) => (
                  <div
                    key={dayInfo.date}
                    onClick={() => selectDay(dayInfo)}
                    className={`
                      aspect-square flex flex-col items-center justify-center p-2 rounded-lg cursor-pointer
                      transition-all duration-200 border
                      ${dayInfo.isToday 
                        ? 'bg-yellow-600/30 border-yellow-400 ring-2 ring-yellow-400' 
                        : 'bg-purple-800/30 hover:bg-purple-700/50 border-purple-600/20'
                      }
                      ${selectedDay?.date === dayInfo.date ? 'ring-2 ring-purple-400 bg-purple-600/50' : ''}
                      ${dayInfo.isSpecial ? 'border-pink-400/50' : ''}
                    `}
                  >
                    <span className="text-purple-100 font-bold text-lg mb-1">{dayInfo.date}</span>
                    <span className="text-yellow-300 text-lg">{dayInfo.rune}</span>
                    <div className="flex items-center gap-1 mt-1">
                      {dayInfo.moonPhase === 'Cheia' && <span className="text-blue-300 text-xs">🌕</span>}
                      {dayInfo.moonPhase === 'Nova' && <span className="text-gray-400 text-xs">🌑</span>}
                      {dayInfo.isToday && <span className="text-yellow-400 text-xs">☀️</span>}
                      {dayInfo.isSpecial && <span className="text-pink-300 text-xs">⭐</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Painel de Detalhes */}
          <div className="space-y-6">
            {selectedDay ? (
              <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-purple-100 mb-4 flex items-center gap-2">
                  <span className="text-3xl">{selectedDay.rune}</span>
                  {selectedDay.date} de {monthNames[currentDate.getMonth()]}
                </h3>
                
                <div className="space-y-4">
                  {/* Deusa do Dia */}
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2 flex items-center gap-2">
                      👑 Deusa do Dia
                    </h4>
                    <p className="text-purple-100 text-lg font-bold">{selectedDay.goddess}</p>
                  </div>

                  {/* Fase Lunar */}
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">🌙 Fase Lunar</h4>
                    <p className="text-purple-100">{selectedDay.moonPhase}</p>
                  </div>

                  {/* Signo Solar */}
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">☀️ Signo Solar</h4>
                    <p className="text-purple-100">{selectedDay.sunSign}</p>
                  </div>

                  {/* Energia do Dia */}
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">⚡ Energia do Dia</h4>
                    <p className="text-purple-100 text-lg">{selectedDay.energy}</p>
                  </div>

                  {/* Correspondências */}
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-3">🔮 Correspondências</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-purple-400">🎨 Cor:</span>
                        <span className="text-purple-100">{selectedDay.color}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-400">🌿 Erva:</span>
                        <span className="text-purple-100">{selectedDay.herb}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-400">💎 Cristal:</span>
                        <span className="text-purple-100">{selectedDay.crystal}</span>
                      </div>
                    </div>
                  </div>

                  {/* Invocação */}
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-3">🙏 Invocação do Dia</h4>
                    <p className="text-purple-100 text-sm leading-relaxed italic">
                      "{selectedDay.invocation}"
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
                <div className="text-center">
                  <div className="text-4xl mb-4">📅</div>
                  <h3 className="text-xl font-bold text-purple-100 mb-2">Selecione um Dia</h3>
                  <p className="text-purple-300">Clique em qualquer dia do calendário para ver suas correspondências astrológicas.</p>
                </div>
              </div>
            )}

            {/* Legenda */}
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-purple-100 mb-4">📖 Legenda</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-blue-300">🌕</span>
                  <span className="text-purple-200">Lua Cheia</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-400">🌑</span>
                  <span className="text-purple-200">Lua Nova</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-yellow-400">☀️</span>
                  <span className="text-purple-200">Hoje</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-pink-300">⭐</span>
                  <span className="text-purple-200">Dia Especial</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-yellow-300 text-lg">ᚱ</span>
                  <span className="text-purple-200">Runa do Dia</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarioOtimizado;

