import React, { useState, useEffect } from 'react';

interface DayInfo {
  date: number;
  dayOfWeek: string;
  moonPhase: string;
  moonPercentage: number;
  moonSign: string;
  sunSign: string;
  goddess: string;
  rune: string;
  tarot: string;
  energy: string;
  color: string;
  herb: string;
  crystal: string;
  incense: string;
  invocation: string;
  favorable: string[];
  avoid: string[];
  isVoidMoon: boolean;
  eclipse?: string;
  isToday: boolean;
  isSpecialDay: boolean;
}

const CalendarioAstrologico: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<DayInfo | null>(null);
  const [calendarDays, setCalendarDays] = useState<DayInfo[]>([]);

  // Dados das deusas por dia do mês
  const goddesses = [
    'Hécate', 'Ártemis', 'Afrodite', 'Atena', 'Deméter', 'Perséfone', 'Hera',
    'Ísis', 'Bastet', 'Sekhmet', 'Hathor', 'Maat', 'Nut', 'Brigid',
    'Morrigan', 'Danu', 'Freya', 'Frigg', 'Hel', 'Skadi', 'Idunn',
    'Kali', 'Durga', 'Lakshmi', 'Saraswati', 'Parvati', 'Ganga', 'Tara',
    'Quan Yin', 'Chang\'e', 'Amaterasu'
  ];

  // Runas por dia
  const runes = [
    'ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ',
    'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ'
  ];

  // Cartas de Tarot
  const tarotCards = [
    'O Louco', 'O Mago', 'A Sacerdotisa', 'A Imperatriz', 'O Imperador',
    'O Hierofante', 'Os Amantes', 'O Carro', 'A Força', 'O Eremita',
    'A Roda da Fortuna', 'A Justiça', 'O Enforcado', 'A Morte',
    'A Temperança', 'O Diabo', 'A Torre', 'A Estrela', 'A Lua', 'O Sol',
    'O Julgamento', 'O Mundo'
  ];

  // Energias do dia
  const energies = [
    'Transformação', 'Criatividade', 'Proteção', 'Amor', 'Prosperidade',
    'Sabedoria', 'Cura', 'Intuição', 'Força', 'Harmonia', 'Renovação',
    'Manifestação', 'Purificação', 'Comunicação', 'Equilíbrio'
  ];

  // Cores mágicas
  const colors = [
    'Violeta', 'Dourado', 'Verde', 'Rosa', 'Azul', 'Vermelho', 'Branco',
    'Prateado', 'Laranja', 'Índigo', 'Turquesa', 'Magenta', 'Coral'
  ];

  // Ervas
  const herbs = [
    'Lavanda', 'Sálvia', 'Alecrim', 'Manjericão', 'Artemísia', 'Jasmim',
    'Rosa', 'Camomila', 'Hortelã', 'Tomilho', 'Louro', 'Canela',
    'Mirra', 'Olíbano', 'Sândalo'
  ];

  // Cristais
  const crystals = [
    'Ametista', 'Quartzo Rosa', 'Citrino', 'Obsidiana', 'Selenita',
    'Labradorita', 'Moonstone', 'Amazonita', 'Sodalita', 'Fluorita',
    'Turmalina', 'Hematita', 'Cornalina', 'Aventurina', 'Jade'
  ];

  // Incensos
  const incenses = [
    'Mirra', 'Olíbano', 'Sândalo', 'Jasmim', 'Rosa', 'Lavanda',
    'Patchouli', 'Nag Champa', 'Copal', 'Benjoim', 'Cedro', 'Pinho'
  ];

  // Calcular fase da lua (simplificado)
  const calculateMoonPhase = (date: Date) => {
    const lunarCycle = 29.53;
    const knownNewMoon = new Date('2024-01-11'); // Data de referência
    const daysSinceNewMoon = Math.floor((date.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24));
    const phase = (daysSinceNewMoon % lunarCycle) / lunarCycle;
    
    if (phase < 0.125) return { name: 'Nova', percentage: Math.round(phase * 8 * 100) };
    if (phase < 0.375) return { name: 'Crescente', percentage: Math.round(phase * 100) };
    if (phase < 0.625) return { name: 'Cheia', percentage: Math.round((1 - Math.abs(0.5 - phase) * 2) * 100) };
    if (phase < 0.875) return { name: 'Minguante', percentage: Math.round((1 - phase) * 100) };
    return { name: 'Nova', percentage: Math.round((1 - phase) * 100) };
  };

  // Calcular signo solar
  const calculateSunSign = (date: Date) => {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Áries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Touro';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gêmeos';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Câncer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leão';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgem';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Escorpião';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagitário';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricórnio';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquário';
    return 'Peixes';
  };

  // Gerar invocação do dia
  const generateInvocation = (goddess: string, energy: string) => {
    const invocations = {
      'Hécate': `Ó Hécate, guardiã das encruzilhadas, ilumina meu caminho com tua sabedoria ancestral. Que a energia de ${energy.toLowerCase()} flua através de mim neste dia.`,
      'Ártemis': `Ó Ártemis, caçadora lunar, concede-me tua força e independência. Que a energia de ${energy.toLowerCase()} me guie em minha jornada.`,
      'Afrodite': `Ó Afrodite, deusa do amor e da beleza, desperta em mim a paixão pela vida. Que a energia de ${energy.toLowerCase()} floresça em meu ser.`,
      'Atena': `Ó Atena, deusa da sabedoria, ilumina minha mente com tua clareza. Que a energia de ${energy.toLowerCase()} me traga discernimento.`,
      'Ísis': `Ó Ísis, grande mãe mágica, envolve-me em tua proteção divina. Que a energia de ${energy.toLowerCase()} se manifeste através de mim.`,
      'Brigid': `Ó Brigid, chama sagrada da inspiração, acende em mim o fogo criativo. Que a energia de ${energy.toLowerCase()} ilumine meu caminho.`,
      'Freya': `Ó Freya, senhora do seidr, desperta em mim os dons mágicos. Que a energia de ${energy.toLowerCase()} flua livremente.`,
      'Kali': `Ó Kali, destruidora de ilusões, liberta-me do que não me serve. Que a energia de ${energy.toLowerCase()} me transforme.`,
      'Quan Yin': `Ó Quan Yin, compassiva bodhisattva, enche meu coração de amor universal. Que a energia de ${energy.toLowerCase()} se expanda.`
    };
    
    return invocations[goddess as keyof typeof invocations] || 
           `Ó ${goddess}, divindade sagrada, abençoa este dia com tua presença. Que a energia de ${energy.toLowerCase()} se manifeste em minha vida.`;
  };

  // Gerar dados do calendário
  const generateCalendarData = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const today = new Date();
    
    const days: DayInfo[] = [];
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const moonPhase = calculateMoonPhase(date);
      const sunSign = calculateSunSign(date);
      const goddess = goddesses[day % goddesses.length];
      const energy = energies[day % energies.length];
      
      const dayInfo: DayInfo = {
        date: day,
        dayOfWeek: date.toLocaleDateString('pt-BR', { weekday: 'long' }),
        moonPhase: moonPhase.name,
        moonPercentage: moonPhase.percentage,
        moonSign: ['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'][day % 12],
        sunSign,
        goddess,
        rune: runes[day % runes.length],
        tarot: tarotCards[day % tarotCards.length],
        energy,
        color: colors[day % colors.length],
        herb: herbs[day % herbs.length],
        crystal: crystals[day % crystals.length],
        incense: incenses[day % incenses.length],
        invocation: generateInvocation(goddess, energy),
        favorable: ['Rituais de ' + energy.toLowerCase(), 'Meditação', 'Trabalhos mágicos'],
        avoid: ['Energias negativas', 'Decisões impulsivas'],
        isVoidMoon: day % 7 === 0, // Simplificado
        eclipse: day === 15 ? 'Eclipse Lunar Parcial' : undefined,
        isToday: day === today.getDate() && month === today.getMonth() && year === today.getFullYear(),
        isSpecialDay: day % 5 === 0
      };
      
      days.push(dayInfo);
    }
    
    setCalendarDays(days);
  };

  useEffect(() => {
    generateCalendarData();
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
                {calendarDays.map((dayInfo) => (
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
                      ${dayInfo.isSpecialDay ? 'border-pink-400/50' : ''}
                    `}
                  >
                    <span className="text-purple-100 font-bold text-lg mb-1">{dayInfo.date}</span>
                    <span className="text-yellow-300 text-lg">{dayInfo.rune}</span>
                    <div className="flex items-center gap-1 mt-1">
                      {dayInfo.moonPhase === 'Cheia' && <span className="text-blue-300 text-xs">🌕</span>}
                      {dayInfo.moonPhase === 'Nova' && <span className="text-gray-400 text-xs">🌑</span>}
                      {dayInfo.isVoidMoon && <span className="text-red-300 text-xs">⚠️</span>}
                      {dayInfo.eclipse && <span className="text-orange-300 text-xs">🌘</span>}
                      {dayInfo.isToday && <span className="text-yellow-400 text-xs">☀️</span>}
                      {dayInfo.isSpecialDay && <span className="text-pink-300 text-xs">⭐</span>}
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
                
                <div className="space-y-4 max-h-96 overflow-y-auto">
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
                    <p className="text-purple-100">{selectedDay.moonPhase} ({selectedDay.moonPercentage}%)</p>
                    <p className="text-purple-200 text-sm">Lua em {selectedDay.moonSign}</p>
                    {selectedDay.isVoidMoon && (
                      <p className="text-red-300 text-sm mt-1">⚠️ Lua Fora de Curso</p>
                    )}
                  </div>

                  {/* Signo Solar */}
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">☀️ Signo Solar</h4>
                    <p className="text-purple-100">{selectedDay.sunSign}</p>
                  </div>

                  {/* Eclipse */}
                  {selectedDay.eclipse && (
                    <div className="bg-orange-800/40 rounded-lg p-4">
                      <h4 className="text-orange-300 font-medium mb-2">🌘 Eclipse</h4>
                      <p className="text-orange-100">{selectedDay.eclipse}</p>
                    </div>
                  )}

                  {/* Energia do Dia */}
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">⚡ Energia do Dia</h4>
                    <p className="text-purple-100 text-lg">{selectedDay.energy}</p>
                  </div>

                  {/* Tarot */}
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">🃏 Carta do Tarot</h4>
                    <p className="text-purple-100">{selectedDay.tarot}</p>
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
                      <div className="flex justify-between">
                        <span className="text-purple-400">🔥 Incenso:</span>
                        <span className="text-purple-100">{selectedDay.incense}</span>
                      </div>
                    </div>
                  </div>

                  {/* Favorável/Evitar */}
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-3">✨ Orientações</h4>
                    <div className="space-y-3">
                      <div>
                        <span className="text-green-300 font-medium">✅ Favorável:</span>
                        <ul className="text-purple-100 text-sm mt-1">
                          {selectedDay.favorable.map((item, index) => (
                            <li key={index}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-red-300 font-medium">❌ Evitar:</span>
                        <ul className="text-purple-100 text-sm mt-1">
                          {selectedDay.avoid.map((item, index) => (
                            <li key={index}>• {item}</li>
                          ))}
                        </ul>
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
                  <p className="text-purple-300">Clique em qualquer dia do calendário para ver suas correspondências astrológicas completas.</p>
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
                  <span className="text-red-300">⚠️</span>
                  <span className="text-purple-200">Lua Fora de Curso</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-orange-300">🌘</span>
                  <span className="text-purple-200">Eclipse</span>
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

export default CalendarioAstrologico;

