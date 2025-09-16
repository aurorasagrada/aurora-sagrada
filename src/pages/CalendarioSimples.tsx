import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Moon, Sun, Calendar } from 'lucide-react';

const CalendarioSimples: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  
  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  
  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Dias vazios do mês anterior
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Dias do mês atual
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };
  
  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
    setSelectedDay(null);
  };
  
  const days = getDaysInMonth(currentDate);
  const today = new Date();
  const isToday = (day: number) => 
    day === today.getDate() && 
    currentDate.getMonth() === today.getMonth() && 
    currentDate.getFullYear() === today.getFullYear();

  const getRunaForDay = (day: number) => {
    const runas = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ', 'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ'];
    return runas[day % runas.length];
  };

  const getEnergyForDay = (day: number) => {
    const energies = ['Transformação', 'Criatividade', 'Proteção', 'Amor', 'Prosperidade', 'Sabedoria', 'Cura'];
    return energies[day % energies.length];
  };

  const getColorForDay = (day: number) => {
    const colors = ['Violeta', 'Dourado', 'Verde', 'Rosa', 'Azul', 'Vermelho', 'Branco'];
    return colors[day % colors.length];
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 flex items-center justify-center gap-3">
            <Calendar className="w-10 h-10 text-purple-400" />
            CALENDÁRIO MÁGICO
          </h1>
          <p className="text-purple-200 max-w-3xl mx-auto">
            Navegue pelos dias e descubra as energias, runas e correspondências mágicas de cada momento.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendário Principal */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
              {/* Cabeçalho do Calendário */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => navigateMonth('prev')}
                  className="p-3 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-purple-300" />
                </button>
                
                <h2 className="text-2xl font-bold text-purple-100">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                
                <button
                  onClick={() => navigateMonth('next')}
                  className="p-3 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-purple-300" />
                </button>
              </div>
              
              {/* Cabeçalho dos Dias */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {dayNames.map((day) => (
                  <div key={day} className="text-center text-purple-300 font-medium py-3 text-lg">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Grade do Calendário */}
              <div className="grid grid-cols-7 gap-2">
                {days.map((day, index) => {
                  if (!day) return <div key={index} className="aspect-square" />;
                  
                  const isSelected = selectedDay === day;
                  
                  return (
                    <div
                      key={index}
                      onClick={() => setSelectedDay(isSelected ? null : day)}
                      className={`
                        aspect-square flex flex-col items-center justify-center p-2 rounded-lg cursor-pointer
                        bg-purple-800/30 hover:bg-purple-700/50 border border-purple-600/20
                        ${isToday(day) ? 'ring-2 ring-yellow-400 bg-yellow-400/10' : ''}
                        ${isSelected ? 'bg-purple-600/50 ring-2 ring-purple-400' : ''}
                        transition-all duration-200 hover:scale-105
                      `}
                    >
                      <span className="text-purple-100 font-bold text-lg mb-1">{day}</span>
                      <span className="text-yellow-300 text-lg">{getRunaForDay(day)}</span>
                      <div className="flex items-center gap-1 mt-1">
                        {day % 7 === 0 && <Moon className="w-3 h-3 text-blue-300" />}
                        {day % 5 === 0 && <Star className="w-3 h-3 text-yellow-300" />}
                        {isToday(day) && <Sun className="w-3 h-3 text-yellow-400" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Painel de Detalhes */}
          <div className="space-y-6">
            {/* Informações do Dia */}
            {selectedDay ? (
              <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-purple-100 mb-4 flex items-center gap-2">
                  <span className="text-3xl">{getRunaForDay(selectedDay)}</span>
                  {selectedDay} de {monthNames[currentDate.getMonth()]}
                </h3>
                
                <div className="space-y-4">
                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2 flex items-center gap-2">
                      <Star className="w-4 h-4" />
                      Energia do Dia
                    </h4>
                    <p className="text-purple-100 text-lg">{getEnergyForDay(selectedDay)}</p>
                  </div>

                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">🌙 Fase Lunar</h4>
                    <p className="text-purple-100">Crescente (66%)</p>
                  </div>

                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">🎨 Cor Mágica</h4>
                    <p className="text-purple-100">{getColorForDay(selectedDay)}</p>
                  </div>

                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">✨ Favorável Para</h4>
                    <p className="text-purple-100">Rituais de {getEnergyForDay(selectedDay).toLowerCase()}, meditação, trabalhos mágicos</p>
                  </div>

                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">⚠️ Evitar</h4>
                    <p className="text-purple-100">Decisões impulsivas, energias negativas</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 text-center">
                <Calendar className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-purple-100 mb-2">
                  Selecione um Dia
                </h3>
                <p className="text-purple-300">
                  Clique em qualquer dia do calendário para ver suas correspondências mágicas e energias.
                </p>
              </div>
            )}

            {/* Legenda */}
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
              <h3 className="text-lg font-bold text-purple-100 mb-4">Legenda</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Moon className="w-4 h-4 text-blue-300" />
                  <span className="text-purple-200">Energia Lunar Especial</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-4 h-4 text-yellow-300" />
                  <span className="text-purple-200">Dia de Poder Mágico</span>
                </div>
                <div className="flex items-center gap-3">
                  <Sun className="w-4 h-4 text-yellow-400" />
                  <span className="text-purple-200">Hoje</span>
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

export default CalendarioSimples;

