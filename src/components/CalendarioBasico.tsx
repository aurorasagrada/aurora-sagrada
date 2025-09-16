import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Moon, Sun } from 'lucide-react';

const CalendarioBasico: React.FC = () => {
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
  
  return (
    <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6">
      {/* Cabeçalho do Calendário */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigateMonth('prev')}
          className="p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-purple-300" />
        </button>
        
        <h2 className="text-xl font-bold text-purple-100">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        
        <button
          onClick={() => navigateMonth('next')}
          className="p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-purple-300" />
        </button>
      </div>
      
      {/* Cabeçalho dos Dias */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map((day) => (
          <div key={day} className="text-center text-purple-300 font-medium py-2">
            {day}
          </div>
        ))}
      </div>
      
      {/* Grade do Calendário */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {days.map((day, index) => {
          if (!day) return <div key={index} className="aspect-square" />;
          
          const isSelected = selectedDay === day;
          
          return (
            <div
              key={index}
              onClick={() => setSelectedDay(isSelected ? null : day)}
              className={`
                aspect-square flex flex-col items-center justify-center p-1 rounded-lg cursor-pointer
                bg-purple-800/30 hover:bg-purple-700/40 border border-purple-600/20
                ${isToday(day) ? 'ring-2 ring-yellow-400' : ''}
                ${isSelected ? 'bg-purple-600/50 ring-2 ring-purple-400' : ''}
                transition-all duration-200
              `}
            >
              <span className="text-purple-100 font-medium text-sm">{day}</span>
              <div className="flex items-center gap-1 mt-1">
                {day % 7 === 0 && <Moon className="w-3 h-3 text-blue-300" />}
                {day % 5 === 0 && <Star className="w-3 h-3 text-yellow-300" />}
                {isToday(day) && <Sun className="w-3 h-3 text-yellow-400" />}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Detalhes do Dia Selecionado */}
      {selectedDay && (
        <div className="bg-purple-800/40 rounded-lg p-4 border border-purple-500/30">
          <h3 className="text-lg font-bold text-purple-100 mb-3">
            {selectedDay} de {monthNames[currentDate.getMonth()]}
          </h3>
          
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-purple-300 font-medium mb-1">🔮 Energia do Dia</h4>
                <p className="text-purple-100">Transformação</p>
              </div>
              <div>
                <h4 className="text-purple-300 font-medium mb-1">🌙 Fase Lunar</h4>
                <p className="text-purple-100">Crescente</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-purple-300 font-medium mb-1">⭐ Favorável Para</h4>
              <p className="text-purple-100">Novos projetos, criatividade, comunicação</p>
            </div>
            
            <div>
              <h4 className="text-purple-300 font-medium mb-1">⚠️ Evitar</h4>
              <p className="text-purple-100">Decisões impulsivas, conflitos desnecessários</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Legenda */}
      <div className="mt-4 text-xs text-purple-300 space-y-1">
        <div className="flex items-center gap-2">
          <Moon className="w-3 h-3 text-blue-300" />
          <span>Energia Lunar</span>
        </div>
        <div className="flex items-center gap-2">
          <Star className="w-3 h-3 text-yellow-300" />
          <span>Dia Especial</span>
        </div>
        <div className="flex items-center gap-2">
          <Sun className="w-3 h-3 text-yellow-400" />
          <span>Hoje</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarioBasico;

