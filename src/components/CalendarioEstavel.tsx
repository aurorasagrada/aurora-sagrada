import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Moon, Sun, Sparkles } from 'lucide-react';

const CalendarioEstavel: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  
  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  
  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  
  // Runas nórdicas para cada dia
  const runes = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ', 'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ'];
  
  // Cartas de Tarot
  const tarotCards = [
    'O Louco', 'O Mago', 'A Sacerdotisa', 'A Imperatriz', 'O Imperador', 'O Hierofante',
    'Os Amantes', 'A Carruagem', 'A Força', 'O Eremita', 'A Roda da Fortuna', 'A Justiça',
    'O Enforcado', 'A Morte', 'A Temperança', 'O Diabo', 'A Torre', 'A Estrela',
    'A Lua', 'O Sol', 'O Julgamento', 'O Mundo'
  ];
  
  // Mantras
  const mantras = [
    'Om Gam Ganapataye Namaha', 'Om Namah Shivaya', 'Om Mani Padme Hum',
    'So Hum', 'Om Shanti Shanti Shanti', 'Gate Gate Paragate Parasamgate Bodhi Svaha',
    'Om Tare Tuttare Ture Svaha', 'Lokah Samastah Sukhino Bhavantu'
  ];
  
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
  
  const getRandomElement = (array: any[]) => array[Math.floor(Math.random() * array.length)];
  const getRandomScore = () => Math.floor(Math.random() * 100);
  
  const getDayData = (day: number) => {
    const seed = day + currentDate.getMonth() + currentDate.getFullYear();
    const runeIndex = seed % runes.length;
    const tarotIndex = seed % tarotCards.length;
    const mantraIndex = seed % mantras.length;
    
    return {
      rune: runes[runeIndex],
      tarot: tarotCards[tarotIndex],
      mantra: mantras[mantraIndex],
      mansaoLunar: ((day - 1) % 28) + 1,
      scores: {
        amor: (seed * 7) % 100,
        trabalho: (seed * 11) % 100,
        prosperidade: (seed * 13) % 100,
        saude: (seed * 17) % 100,
        espiritualidade: (seed * 19) % 100
      }
    };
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
      
      {/* Filtros Temáticos */}
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { name: 'Amor', icon: '💕' },
          { name: 'Trabalho', icon: '💼' },
          { name: 'Prosperidade', icon: '💰' },
          { name: 'Saúde', icon: '🌿' },
          { name: 'Espiritualidade', icon: '🔮' }
        ].map((tema) => (
          <button
            key={tema.name}
            className="px-3 py-1 rounded-full bg-purple-600/20 text-purple-200 text-sm hover:bg-purple-600/40 transition-colors"
          >
            {tema.icon} {tema.name} {getRandomScore()}%
          </button>
        ))}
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
          
          const dayData = getDayData(day);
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
                <span className="text-xs text-purple-300">{dayData.rune}</span>
                {day % 7 === 0 && <Moon className="w-3 h-3 text-blue-300" />}
                {day % 5 === 0 && <Star className="w-3 h-3 text-yellow-300" />}
                {isToday(day) && <Sparkles className="w-3 h-3 text-gold-400" />}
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
          
          {(() => {
            const dayData = getDayData(selectedDay);
            return (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-purple-300 font-medium mb-1">🔮 Runa do Dia</h4>
                    <p className="text-purple-100 text-2xl">{dayData.rune}</p>
                  </div>
                  <div>
                    <h4 className="text-purple-300 font-medium mb-1">🃏 Tarot</h4>
                    <p className="text-purple-100">{dayData.tarot}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-purple-300 font-medium mb-1">🕉️ Mantra</h4>
                  <p className="text-purple-100 italic">{dayData.mantra}</p>
                </div>
                
                <div>
                  <h4 className="text-purple-300 font-medium mb-1">🌙 Mansão Lunar</h4>
                  <p className="text-purple-100">{dayData.mansaoLunar}ª Mansão</p>
                </div>
                
                <div>
                  <h4 className="text-purple-300 font-medium mb-2">⭐ Eleições Mágicas</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-purple-200">💕 Amor:</span>
                      <span className={`font-medium ${dayData.scores.amor > 70 ? 'text-green-400' : dayData.scores.amor > 40 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {dayData.scores.amor}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-200">💼 Trabalho:</span>
                      <span className={`font-medium ${dayData.scores.trabalho > 70 ? 'text-green-400' : dayData.scores.trabalho > 40 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {dayData.scores.trabalho}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-200">💰 Prosperidade:</span>
                      <span className={`font-medium ${dayData.scores.prosperidade > 70 ? 'text-green-400' : dayData.scores.prosperidade > 40 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {dayData.scores.prosperidade}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-200">🌿 Saúde:</span>
                      <span className={`font-medium ${dayData.scores.saude > 70 ? 'text-green-400' : dayData.scores.saude > 40 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {dayData.scores.saude}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
      
      {/* Legenda */}
      <div className="mt-4 text-xs text-purple-300 space-y-1">
        <div className="flex items-center gap-2">
          <Moon className="w-3 h-3 text-blue-300" />
          <span>Fase Lunar Especial</span>
        </div>
        <div className="flex items-center gap-2">
          <Star className="w-3 h-3 text-yellow-300" />
          <span>Eleição Mágica Favorável</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles className="w-3 h-3 text-gold-400" />
          <span>Hoje</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarioEstavel;

