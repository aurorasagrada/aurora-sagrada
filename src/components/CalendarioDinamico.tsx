import React, { useState, useEffect } from 'react';
import CalculosAstrologicos from '../astro/calculosAvancados';

interface DayData {
  day: number;
  date: Date;
  deusa: {
    nome: string;
    origem: string;
    dominio: string[];
    energia: string;
    cor: string;
    simbolo: string;
    oferendas: string[];
    invocacao: string;
    mantra: string;
  };
  runa: string;
  fase: {
    nome: string;
    simbolo: string;
    porcentagem: number;
    energia: string;
    favoravel: string[];
    desfavoravel: string[];
  };
  signo: {
    signo: string;
    grau: number;
    elemento: string;
    modalidade: string;
  };
  mansaoLunar: {
    mansao: number;
    nome: string;
    dados: any;
  };
  correspondencias: {
    cristais: string[];
    ervas: string[];
    cores: string[];
    incensos: string[];
    atividades: string[];
  };
  aspectos: string[];
}

interface CalendarioDinamicoProps {
  year?: number;
  month?: number;
}

const CalendarioDinamico: React.FC<CalendarioDinamicoProps> = ({ 
  year = new Date().getFullYear(), 
  month = new Date().getMonth() 
}) => {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [currentMonth, setCurrentMonth] = useState(month);
  const [currentYear, setCurrentYear] = useState(year);
  const [monthData, setMonthData] = useState<DayData[]>([]);
  const [loading, setLoading] = useState(true);
  
  const calculosAstro = new CalculosAstrologicos();

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  // Dados das deusas por dia do mês (ciclo de 30 dias)
  const deusasCiclo = [
    'Hécate', 'Diana', 'Ísis', 'Afrodite', 'Atena', 'Artemis', 'Perséfone', 'Deméter', 'Hera', 'Freya',
    'Brigid', 'Morrigan', 'Kali', 'Lakshmi', 'Saraswati', 'Durga', 'Quan Yin', 'Tara', 'Inanna', 'Ishtar',
    'Sekhmet', 'Bastet', 'Maat', 'Nut', 'Hathor', 'Neith', 'Selene', 'Luna', 'Ceres', 'Vesta'
  ];

  // Runas em ciclo de 24 (Elder Futhark)
  const runasCiclo = [
    'ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ',
    'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ'
  ];

  // Energias correspondentes às deusas
  const energiasCiclo = [
    'Transformação', 'Caça', 'Magia', 'Amor', 'Sabedoria', 'Proteção', 'Mistério', 'Colheita', 'União', 'Fertilidade',
    'Criatividade', 'Guerra', 'Destruição', 'Prosperidade', 'Conhecimento', 'Força', 'Compaixão', 'Libertação', 'Descida', 'Paixão',
    'Cura', 'Alegria', 'Justiça', 'Céu', 'Música', 'Tecelagem', 'Lua', 'Ciclos', 'Grãos', 'Lar'
  ];

  // Função para calcular fase lunar aproximada
  const calcularFaseLunar = (date: Date): string => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // Algoritmo simplificado para fase lunar
    const c = Math.floor((year - 1900) / 100);
    const e = 2 * (year - 1900 - 100 * c);
    const f = Math.floor((month + 1) * 30.6);
    const jd = 365.25 * (year - 1900) + f + day - 694039.09;
    const phase = (jd / 29.5305882) % 1;
    
    if (phase < 0.125) return '🌑 Nova';
    if (phase < 0.375) return '🌓 Crescente';
    if (phase < 0.625) return '🌕 Cheia';
    if (phase < 0.875) return '🌗 Minguante';
    return '🌑 Nova';
  };

  // Função para calcular signo solar
  const calcularSignoSolar = (date: Date): string => {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return '♈ Áries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return '♉ Touro';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return '♊ Gêmeos';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return '♋ Câncer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return '♌ Leão';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return '♍ Virgem';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return '♎ Libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return '♏ Escorpião';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return '♐ Sagitário';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return '♑ Capricórnio';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return '♒ Aquário';
    return '♓ Peixes';
  };

  // Função para calcular mansão lunar (28 mansões)
  const calcularMansaoLunar = (date: Date): string => {
    const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000);
    const mansao = (dayOfYear % 28) + 1;
    return `${mansao}ª Mansão`;
  };

  // Função para gerar dados do mês usando cálculos astrológicos reais
  const gerarDadosDoMes = (year: number, month: number): DayData[] => {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const dados: DayData[] = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const runaIndex = (day - 1) % 24;

      // Usar cálculos astrológicos reais
      const deusa = calculosAstro.obterDeusaDoDia(date);
      const fase = calculosAstro.calcularFaseLunar(date);
      const signo = calculosAstro.calcularSignoSolar(date);
      const mansaoLunar = calculosAstro.calcularMansaoLunar(date);
      const correspondencias = calculosAstro.gerarCorrespondenciasDoDia(date);

      const dayData: DayData = {
        day,
        date,
        deusa,
        runa: runasCiclo[runaIndex],
        fase,
        signo,
        mansaoLunar,
        correspondencias,
        aspectos: ['Harmonia', 'Crescimento', 'Transformação']
      };

      dados.push(dayData);
    }

    return dados;
  };

  useEffect(() => {
    setLoading(true);
    const dados = gerarDadosDoMes(currentYear, currentMonth);
    setMonthData(dados);
    setLoading(false);
  }, [currentYear, currentMonth]);

  const getDayData = (day: number): DayData | null => {
    return monthData.find(d => d.day === day) || null;
  };

  const renderCalendar = () => {
    const days = [];
    const firstDay = new Date(currentYear, currentMonth, 1);
    const firstDayOfWeek = firstDay.getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    // Adicionar células vazias para os dias antes do início do mês
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(
        <div key={`empty-${i}`} className="h-16 border border-purple-700/20"></div>
      );
    }
    
    // Adicionar os dias do mês
    for (let day = 1; day <= daysInMonth; day++) {
      const dayData = getDayData(day);
      const isToday = new Date().getDate() === day && 
                     new Date().getMonth() === currentMonth && 
                     new Date().getFullYear() === currentYear;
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
          <span className="text-purple-300 text-xs">{dayData?.runa}</span>
          <span className="text-purple-400 text-xs">{dayData?.fase.simbolo}</span>
        </div>
      );
    }
    
    return days;
  };

  const navigateMonth = (direction: number) => {
    let newMonth = currentMonth + direction;
    let newYear = currentYear;
    
    if (newMonth > 11) {
      newMonth = 0;
      newYear++;
    } else if (newMonth < 0) {
      newMonth = 11;
      newYear--;
    }
    
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
    setSelectedDay(null);
  };

  const selectedDayData = selectedDay ? getDayData(selectedDay) : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-purple-200 text-xl">Carregando calendário mágico...</div>
      </div>
    );
  }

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
              {/* Header do Mês com Navegação */}
              <div className="flex items-center justify-between mb-6">
                <button 
                  onClick={() => navigateMonth(-1)}
                  className="text-purple-300 hover:text-purple-100 text-2xl font-bold transition-colors"
                >
                  ‹
                </button>
                <h2 className="text-3xl font-bold text-purple-100">
                  {monthNames[currentMonth]} {currentYear}
                </h2>
                <button 
                  onClick={() => navigateMonth(1)}
                  className="text-purple-300 hover:text-purple-100 text-2xl font-bold transition-colors"
                >
                  ›
                </button>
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
                  <span className="text-purple-300">Hoje</span>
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
                    <p className="text-purple-300">{monthNames[currentMonth]} {currentYear}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2 flex items-center gap-2">
                        {selectedDayData.deusa.simbolo} Deusa do Dia
                      </h4>
                      <p className="text-purple-100 text-lg font-bold">{selectedDayData.deusa.nome}</p>
                      <p className="text-purple-300 text-sm">Origem: {selectedDayData.deusa.origem}</p>
                      <p className="text-purple-300 text-sm">Domínios: {selectedDayData.deusa.dominio.join(', ')}</p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">⚡ Energia</h4>
                      <p className="text-purple-100">{selectedDayData.deusa.energia}</p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">🌙 Fase Lunar</h4>
                      <p className="text-purple-100">{selectedDayData.fase.simbolo} {selectedDayData.fase.nome}</p>
                      <p className="text-purple-300 text-sm">{selectedDayData.fase.energia}</p>
                      <div className="w-full bg-purple-900 rounded-full h-2 mt-2">
                        <div 
                          className="bg-purple-400 h-2 rounded-full" 
                          style={{ width: `${selectedDayData.fase.porcentagem}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">⭐ Signo Solar</h4>
                      <p className="text-purple-100">{selectedDayData.signo.signo} {selectedDayData.signo.grau}°</p>
                      <p className="text-purple-300 text-sm">Elemento: {selectedDayData.signo.elemento}</p>
                      <p className="text-purple-300 text-sm">Modalidade: {selectedDayData.signo.modalidade}</p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">🏰 Mansão Lunar</h4>
                      <p className="text-purple-100">{selectedDayData.mansaoLunar.mansao}ª - {selectedDayData.mansaoLunar.nome}</p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">ᚱ Runa do Dia</h4>
                      <p className="text-purple-100 text-3xl text-center">{selectedDayData.runa}</p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">🙏 Invocação</h4>
                      <p className="text-purple-100 text-sm italic leading-relaxed">
                        {selectedDayData.deusa.invocacao}
                      </p>
                    </div>

                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-bold mb-2">🕉️ Mantra</h4>
                      <p className="text-purple-100 text-center font-bold">
                        {selectedDayData.deusa.mantra}
                      </p>
                    </div>

                    <div className="bg-green-800/40 rounded-lg p-4">
                      <h4 className="text-green-300 font-bold mb-2">✅ Favorável Hoje</h4>
                      <ul className="text-green-100 text-sm space-y-1">
                        {selectedDayData.fase.favoravel.map((item, index) => (
                          <li key={index}>• {item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-red-800/40 rounded-lg p-4">
                      <h4 className="text-red-300 font-bold mb-2">⚠️ Evitar Hoje</h4>
                      <ul className="text-red-100 text-sm space-y-1">
                        {selectedDayData.fase.desfavoravel.map((item, index) => (
                          <li key={index}>• {item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-blue-800/40 rounded-lg p-4">
                      <h4 className="text-blue-300 font-bold mb-2">🔮 Correspondências</h4>
                      <div className="text-blue-100 text-sm space-y-2">
                        <div>
                          <span className="text-blue-400 font-bold">Cristais:</span>
                          <p>{selectedDayData.correspondencias.cristais.slice(0, 3).join(', ')}</p>
                        </div>
                        <div>
                          <span className="text-blue-400 font-bold">Ervas:</span>
                          <p>{selectedDayData.correspondencias.ervas.slice(0, 3).join(', ')}</p>
                        </div>
                        <div>
                          <span className="text-blue-400 font-bold">Incensos:</span>
                          <p>{selectedDayData.correspondencias.incensos.slice(0, 3).join(', ')}</p>
                        </div>
                        <div>
                          <span className="text-blue-400 font-bold">Oferendas:</span>
                          <p>{selectedDayData.deusa.oferendas.slice(0, 3).join(', ')}</p>
                        </div>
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
                    <li>🏰 Mansão lunar</li>
                    <li>ᚱ Runa correspondente</li>
                    <li>🙏 Invocação personalizada</li>
                    <li>✅ Atividades favoráveis</li>
                    <li>🔮 Correspondências mágicas</li>
                  </ul>
                  
                  <div className="mt-6 p-4 bg-yellow-800/20 rounded-lg">
                    <p className="text-yellow-300 text-sm">
                      💡 <strong>Navegue pelos meses</strong> usando as setas ‹ ›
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

export default CalendarioDinamico;
