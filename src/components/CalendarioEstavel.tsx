import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar, Moon, Star, Sparkles } from 'lucide-react';

interface DayInfo {
  day: number;
  date: Date;
  fase: string;
  signo: string;
  energia: string;
  cor: string;
}

const CalendarioEstavel: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  // Dados estáticos para evitar loops infinitos
  const fases = ['🌑 Nova', '🌓 Crescente', '🌕 Cheia', '🌗 Minguante'];
  const signos = ['♈ Áries', '♉ Touro', '♊ Gêmeos', '♋ Câncer', '♌ Leão', '♍ Virgem', 
                  '♎ Libra', '♏ Escorpião', '♐ Sagitário', '♑ Capricórnio', '♒ Aquário', '♓ Peixes'];
  const energias = ['Renovação', 'Crescimento', 'Manifestação', 'Liberação'];
  const cores = ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981'];

  // Gerar dados do mês de forma estável
  const monthData = useMemo(() => {
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const data: DayInfo[] = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const dayOfYear = Math.floor((date.getTime() - new Date(currentYear, 0, 0).getTime()) / 86400000);
      
      data.push({
        day,
        date,
        fase: fases[day % 4],
        signo: signos[Math.floor(dayOfYear / 30) % 12],
        energia: energias[day % 4],
        cor: cores[day % 4]
      });
    }

    return data;
  }, [currentYear, currentMonth]);

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(currentMonth - 1);
    } else {
      newDate.setMonth(currentMonth + 1);
    }
    setCurrentDate(newDate);
    setSelectedDay(null);
  };

  const renderCalendar = () => {
    const days = [];
    const firstDay = new Date(currentYear, currentMonth, 1);
    const firstDayOfWeek = firstDay.getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    // Cabeçalho dos dias da semana
    const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    
    // Células vazias para os dias antes do início do mês
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(
        <div key={`empty-${i}`} className="h-20 border border-purple-700/20 bg-purple-900/10"></div>
      );
    }
    
    // Dias do mês
    for (let day = 1; day <= daysInMonth; day++) {
      const dayInfo = monthData.find(d => d.day === day);
      const isToday = new Date().getDate() === day && 
                     new Date().getMonth() === currentMonth && 
                     new Date().getFullYear() === currentYear;
      const isSelected = selectedDay === day;
      
      days.push(
        <motion.div
          key={day}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`h-20 border border-purple-700/20 cursor-pointer relative overflow-hidden
            ${isToday ? 'bg-purple-600/30 border-purple-400' : 'bg-purple-900/20 hover:bg-purple-800/30'}
            ${isSelected ? 'ring-2 ring-purple-400' : ''}
          `}
          onClick={() => setSelectedDay(day)}
        >
          <div className="p-2 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className={`text-sm font-medium ${isToday ? 'text-purple-200' : 'text-purple-300'}`}>
                {day}
              </span>
              {dayInfo && (
                <span className="text-xs" style={{ color: dayInfo.cor }}>
                  {dayInfo.fase.split(' ')[0]}
                </span>
              )}
            </div>
            
            {dayInfo && (
              <div className="text-xs text-purple-400 space-y-1">
                <div className="truncate">{dayInfo.signo.split(' ')[1]}</div>
                <div className="truncate">{dayInfo.energia}</div>
              </div>
            )}
          </div>
          
          {isToday && (
            <div className="absolute top-1 right-1">
              <Sparkles className="w-3 h-3 text-purple-300" />
            </div>
          )}
        </motion.div>
      );
    }
    
    return (
      <div className="grid grid-cols-7 gap-1">
        {/* Cabeçalho dos dias da semana */}
        {weekDays.map(day => (
          <div key={day} className="h-10 flex items-center justify-center bg-purple-800/40 text-purple-200 text-sm font-medium">
            {day}
          </div>
        ))}
        {/* Dias do calendário */}
        {days}
      </div>
    );
  };

  const selectedDayInfo = selectedDay ? monthData.find(d => d.day === selectedDay) : null;

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Cabeçalho do Calendário */}
      <div className="aurora-card mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="aurora-title text-2xl flex items-center">
            <Calendar className="w-6 h-6 mr-3" />
            Calendário Astrológico
          </h2>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigateMonth('prev')}
              className="aurora-btn-secondary p-2"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <h3 className="aurora-title text-xl min-w-[200px] text-center">
              {currentDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
            </h3>
            
            <button
              onClick={() => navigateMonth('next')}
              className="aurora-btn-secondary p-2"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Calendário */}
        {renderCalendar()}
      </div>

      {/* Painel de Informações do Dia Selecionado */}
      {selectedDayInfo && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="aurora-card"
        >
          <h3 className="aurora-title text-xl mb-4 flex items-center">
            <Star className="w-5 h-5 mr-2" />
            {selectedDayInfo.date.toLocaleDateString('pt-BR', { 
              weekday: 'long', 
              day: 'numeric', 
              month: 'long', 
              year: 'numeric' 
            })}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Fase Lunar */}
            <div className="bg-purple-800/30 rounded-lg p-4">
              <h4 className="text-purple-300 font-medium mb-2 flex items-center">
                <Moon className="w-4 h-4 mr-2" />
                Fase Lunar
              </h4>
              <p className="text-purple-200 text-lg">{selectedDayInfo.fase}</p>
              <p className="text-purple-400 text-sm mt-1">Energia: {selectedDayInfo.energia}</p>
            </div>
            
            {/* Signo Solar */}
            <div className="bg-purple-800/30 rounded-lg p-4">
              <h4 className="text-purple-300 font-medium mb-2">Signo Solar</h4>
              <p className="text-purple-200 text-lg">{selectedDayInfo.signo}</p>
              <p className="text-purple-400 text-sm mt-1">Influência dominante</p>
            </div>
            
            {/* Cor do Dia */}
            <div className="bg-purple-800/30 rounded-lg p-4">
              <h4 className="text-purple-300 font-medium mb-2">Cor Mágica</h4>
              <div className="flex items-center space-x-3">
                <div 
                  className="w-8 h-8 rounded-full border-2 border-purple-400"
                  style={{ backgroundColor: selectedDayInfo.cor }}
                ></div>
                <p className="text-purple-200">Cor do dia</p>
              </div>
            </div>
          </div>
          
          {/* Correspondências Mágicas */}
          <div className="mt-6 bg-purple-800/20 rounded-lg p-4">
            <h4 className="text-purple-300 font-medium mb-3">Correspondências Mágicas</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-purple-400">Cristais recomendados:</span>
                <p className="text-purple-200">Ametista, Quartzo Rosa, Selenita</p>
              </div>
              <div>
                <span className="text-purple-400">Ervas favoráveis:</span>
                <p className="text-purple-200">Lavanda, Alecrim, Sálvia</p>
              </div>
              <div>
                <span className="text-purple-400">Atividades mágicas:</span>
                <p className="text-purple-200">Meditação, Limpeza energética, Proteção</p>
              </div>
              <div>
                <span className="text-purple-400">Elemento dominante:</span>
                <p className="text-purple-200">Água, Intuição, Emoções</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default CalendarioEstavel;
