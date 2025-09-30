import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Sun, Moon, Star, Zap, Calendar, MapPin, Settings } from 'lucide-react';

interface HoraPlanetaria {
  planeta: string;
  simbolo: string;
  inicio: Date;
  fim: Date;
  duracao: number;
  numero: number;
  tipo: 'diurna' | 'noturna';
  correspondencias: {
    cores: string[];
    cristais: string[];
    ervas: string[];
    incensos: string[];
    metais: string[];
  };
  energia: string;
  rituais_favoraveis: string[];
  evitar: string[];
  mantra: string;
}

interface ConfiguracaoLocal {
  latitude: number;
  longitude: number;
  timezone: string;
  cidade: string;
}

const HorasPlanetarias: React.FC = () => {
  const [horaAtual, setHoraAtual] = useState<HoraPlanetaria | null>(null);
  const [horasHoje, setHorasHoje] = useState<HoraPlanetaria[]>([]);
  const [configuracao, setConfiguracao] = useState<ConfiguracaoLocal>({
    latitude: -23.5505,
    longitude: -46.6333,
    timezone: 'America/Sao_Paulo',
    cidade: 'São Paulo, Brasil'
  });
  const [mostrarConfig, setMostrarConfig] = useState(false);
  const [dataEscolhida, setDataEscolhida] = useState<Date>(new Date());

  // Ordem dos planetas para os dias da semana
  const planetasPorDia = {
    0: 'Sol',      // Domingo
    1: 'Lua',      // Segunda
    2: 'Marte',    // Terça
    3: 'Mercúrio', // Quarta
    4: 'Júpiter',  // Quinta
    5: 'Vênus',    // Sexta
    6: 'Saturno'   // Sábado
  };

  // Sequência planetária das horas
  const sequenciaPlanetaria = ['Saturno', 'Júpiter', 'Marte', 'Sol', 'Vênus', 'Mercúrio', 'Lua'];

  // Correspondências planetárias completas
  const correspondenciasPlanetarias = {
    'Sol': {
      simbolo: '☉',
      cores: ['Dourado', 'Amarelo', 'Laranja'],
      cristais: ['Citrino', 'Topázio', 'Âmbar', 'Heliodoro'],
      ervas: ['Girassol', 'Louro', 'Canela', 'Calêndula'],
      incensos: ['Olíbano', 'Copal', 'Sândalo'],
      metais: ['Ouro'],
      energia: 'Poder, autoridade, sucesso, vitalidade, liderança',
      rituais_favoraveis: ['Liderança', 'Sucesso', 'Cura', 'Proteção', 'Autoridade', 'Fama'],
      evitar: ['Humildade excessiva', 'Trabalhos noturnos', 'Magia lunar'],
      mantra: 'OM SURYAYA NAMAHA - Eu irradio poder solar, eu sou autoridade divina.'
    },
    'Lua': {
      simbolo: '☽',
      cores: ['Prateado', 'Branco', 'Azul claro'],
      cristais: ['Pedra da Lua', 'Selenita', 'Pérola', 'Opala'],
      ervas: ['Jasmim', 'Artemísia', 'Camomila', 'Íris'],
      incensos: ['Jasmim', 'Lótus', 'Mirra'],
      metais: ['Prata'],
      energia: 'Intuição, emoções, sonhos, psiquismo, maternidade',
      rituais_favoraveis: ['Intuição', 'Sonhos', 'Psiquismo', 'Proteção familiar', 'Cura emocional'],
      evitar: ['Decisões racionais', 'Confrontos', 'Magia solar'],
      mantra: 'OM CHANDRAYA NAMAHA - Eu fluo com a sabedoria lunar, eu sou intuição pura.'
    },
    'Marte': {
      simbolo: '♂',
      cores: ['Vermelho', 'Laranja', 'Escarlate'],
      cristais: ['Rubi', 'Hematita', 'Granada', 'Jaspe vermelho'],
      ervas: ['Pimenta', 'Gengibre', 'Urtiga', 'Cardo'],
      incensos: ['Dragão', 'Pimenta', 'Canela'],
      metais: ['Ferro'],
      energia: 'Coragem, força, guerra, paixão, energia',
      rituais_favoraveis: ['Coragem', 'Proteção', 'Força', 'Competição', 'Paixão', 'Guerra mágica'],
      evitar: ['Paz', 'Diplomacia', 'Trabalhos delicados'],
      mantra: 'OM ANGARAKAYA NAMAHA - Eu sou força marciana, eu sou coragem invencível.'
    },
    'Mercúrio': {
      simbolo: '☿',
      cores: ['Amarelo', 'Azul claro', 'Multicolorido'],
      cristais: ['Ágata', 'Citrino', 'Sodalita', 'Fluorita'],
      ervas: ['Lavanda', 'Manjericão', 'Hortelã', 'Verbena'],
      incensos: ['Lavanda', 'Eucalipto', 'Bergamota'],
      metais: ['Mercúrio', 'Liga metálica'],
      energia: 'Comunicação, intelecto, viagens, comércio, magia',
      rituais_favoraveis: ['Comunicação', 'Estudos', 'Viagens', 'Comércio', 'Magia', 'Escrita'],
      evitar: ['Silêncio', 'Isolamento', 'Decisões emocionais'],
      mantra: 'OM BUDHAYA NAMAHA - Eu comunico com clareza, eu sou sabedoria mercurial.'
    },
    'Júpiter': {
      simbolo: '♃',
      cores: ['Azul royal', 'Púrpura', 'Dourado'],
      cristais: ['Safira', 'Lápis lazúli', 'Ametista', 'Turquesa'],
      ervas: ['Sálvia', 'Cedro', 'Carvalho', 'Hissopo'],
      incensos: ['Cedro', 'Sândalo', 'Olíbano'],
      metais: ['Estanho'],
      energia: 'Expansão, sabedoria, abundância, justiça, espiritualidade',
      rituais_favoraveis: ['Abundância', 'Sabedoria', 'Justiça', 'Expansão', 'Espiritualidade', 'Ensino'],
      evitar: ['Mesquinhez', 'Injustiça', 'Materialismo excessivo'],
      mantra: 'OM BRIHASPATAYE NAMAHA - Eu expando com sabedoria jupiteriana, eu sou abundância.'
    },
    'Vênus': {
      simbolo: '♀',
      cores: ['Verde', 'Rosa', 'Azul claro'],
      cristais: ['Esmeralda', 'Quartzo rosa', 'Jade', 'Turmalina rosa'],
      ervas: ['Rosa', 'Violeta', 'Morango', 'Hibisco'],
      incensos: ['Rosa', 'Ylang-ylang', 'Sândalo'],
      metais: ['Cobre'],
      energia: 'Amor, beleza, harmonia, arte, relacionamentos',
      rituais_favoraveis: ['Amor', 'Beleza', 'Arte', 'Harmonia', 'Relacionamentos', 'Prosperidade'],
      evitar: ['Conflitos', 'Feiura', 'Discórdia'],
      mantra: 'OM SHUKRAYA NAMAHA - Eu irradio amor venusiano, eu sou beleza e harmonia.'
    },
    'Saturno': {
      simbolo: '♄',
      cores: ['Preto', 'Marrom', 'Cinza escuro'],
      cristais: ['Ônix', 'Obsidiana', 'Hematita', 'Quartzo fumê'],
      ervas: ['Cipreste', 'Comfrei', 'Patchouli', 'Vetiver'],
      incensos: ['Mirra', 'Patchouli', 'Cipreste'],
      metais: ['Chumbo'],
      energia: 'Disciplina, estrutura, limitação, tempo, karma',
      rituais_favoraveis: ['Disciplina', 'Banimento', 'Estrutura', 'Karma', 'Limitações', 'Tempo'],
      evitar: ['Pressa', 'Superficialidade', 'Irresponsabilidade'],
      mantra: 'OM SHANAYE NAMAHA - Eu aceito a disciplina saturnina, eu sou estrutura sólida.'
    }
  };

  // Calcular nascer e pôr do sol (simplificado)
  const calcularNascerPorSol = (data: Date, lat: number, lng: number) => {
    // Cálculo simplificado - em produção usaria biblioteca astronômica
    const diaAno = Math.floor((data.getTime() - new Date(data.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    const declinacao = 23.45 * Math.sin((360 * (284 + diaAno) / 365) * Math.PI / 180);
    const latRad = lat * Math.PI / 180;
    const declRad = declinacao * Math.PI / 180;
    
    const anguloHora = Math.acos(-Math.tan(latRad) * Math.tan(declRad));
    const duracaoDia = 2 * anguloHora * 12 / Math.PI;
    
    const nascerSol = new Date(data);
    nascerSol.setHours(12 - duracaoDia / 2, 0, 0, 0);
    
    const porSol = new Date(data);
    porSol.setHours(12 + duracaoDia / 2, 0, 0, 0);
    
    return { nascer: nascerSol, por: porSol };
  };

  // Calcular horas planetárias
  const calcularHorasPlanetarias = (data: Date): HoraPlanetaria[] => {
    const { nascer, por } = calcularNascerPorSol(data, configuracao.latitude, configuracao.longitude);
    const diaSemana = data.getDay();
    const planetaDia = planetasPorDia[diaSemana as keyof typeof planetasPorDia];
    
    // Encontrar índice do planeta regente do dia
    const indicePlanetaDia = sequenciaPlanetaria.indexOf(planetaDia);
    
    // Duração das horas diurnas e noturnas
    const duracaoDiurna = (por.getTime() - nascer.getTime()) / 12; // 12 horas diurnas
    const duracaoNoturna = (24 * 60 * 60 * 1000 - (por.getTime() - nascer.getTime())) / 12; // 12 horas noturnas
    
    const horas: HoraPlanetaria[] = [];
    
    // Horas diurnas (1-12)
    for (let i = 0; i < 12; i++) {
      const indicePlaneta = (indicePlanetaDia + i) % 7;
      const planeta = sequenciaPlanetaria[indicePlaneta];
      const correspondencia = correspondenciasPlanetarias[planeta as keyof typeof correspondenciasPlanetarias];
      
      const inicio = new Date(nascer.getTime() + i * duracaoDiurna);
      const fim = new Date(nascer.getTime() + (i + 1) * duracaoDiurna);
      
      horas.push({
        planeta,
        simbolo: correspondencia.simbolo,
        inicio,
        fim,
        duracao: duracaoDiurna,
        numero: i + 1,
        tipo: 'diurna',
        correspondencias: {
          cores: correspondencia.cores,
          cristais: correspondencia.cristais,
          ervas: correspondencia.ervas,
          incensos: correspondencia.incensos,
          metais: correspondencia.metais
        },
        energia: correspondencia.energia,
        rituais_favoraveis: correspondencia.rituais_favoraveis,
        evitar: correspondencia.evitar,
        mantra: correspondencia.mantra
      });
    }
    
    // Horas noturnas (13-24)
    for (let i = 0; i < 12; i++) {
      const indicePlaneta = (indicePlanetaDia + 12 + i) % 7;
      const planeta = sequenciaPlanetaria[indicePlaneta];
      const correspondencia = correspondenciasPlanetarias[planeta as keyof typeof correspondenciasPlanetarias];
      
      const inicio = new Date(por.getTime() + i * duracaoNoturna);
      const fim = new Date(por.getTime() + (i + 1) * duracaoNoturna);
      
      horas.push({
        planeta,
        simbolo: correspondencia.simbolo,
        inicio,
        fim,
        duracao: duracaoNoturna,
        numero: i + 13,
        tipo: 'noturna',
        correspondencias: {
          cores: correspondencia.cores,
          cristais: correspondencia.cristais,
          ervas: correspondencia.ervas,
          incensos: correspondencia.incensos,
          metais: correspondencia.metais
        },
        energia: correspondencia.energia,
        rituais_favoraveis: correspondencia.rituais_favoraveis,
        evitar: correspondencia.evitar,
        mantra: correspondencia.mantra
      });
    }
    
    return horas;
  };

  // Encontrar hora planetária atual
  const encontrarHoraAtual = (horas: HoraPlanetaria[]): HoraPlanetaria | null => {
    const agora = new Date();
    return horas.find(hora => agora >= hora.inicio && agora < hora.fim) || null;
  };

  // Atualizar horas planetárias
  useEffect(() => {
    const atualizarHoras = () => {
      const horas = calcularHorasPlanetarias(dataEscolhida);
      setHorasHoje(horas);
      setHoraAtual(encontrarHoraAtual(horas));
    };

    atualizarHoras();
    const interval = setInterval(atualizarHoras, 60000); // Atualizar a cada minuto

    return () => clearInterval(interval);
  }, [dataEscolhida, configuracao]);

  const formatarHora = (data: Date): string => {
    return data.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit',
      timeZone: configuracao.timezone 
    });
  };

  const formatarDuracao = (duracao: number): string => {
    const minutos = Math.round(duracao / (1000 * 60));
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;
    return `${horas}h ${mins}m`;
  };

  const getPlanetaColor = (planeta: string): string => {
    const cores = {
      'Sol': 'from-yellow-600/20 to-orange-600/20 border-yellow-500/30',
      'Lua': 'from-blue-600/20 to-purple-600/20 border-blue-500/30',
      'Marte': 'from-red-600/20 to-orange-600/20 border-red-500/30',
      'Mercúrio': 'from-green-600/20 to-blue-600/20 border-green-500/30',
      'Júpiter': 'from-purple-600/20 to-indigo-600/20 border-purple-500/30',
      'Vênus': 'from-pink-600/20 to-rose-600/20 border-pink-500/30',
      'Saturno': 'from-gray-600/20 to-slate-600/20 border-gray-500/30'
    };
    return cores[planeta as keyof typeof cores] || 'from-purple-600/20 to-pink-600/20 border-purple-500/30';
  };

  const planetaRegenteDia = planetasPorDia[dataEscolhida.getDay() as keyof typeof planetasPorDia];

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Cabeçalho */}
      <div className="aurora-card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="aurora-title text-3xl flex items-center">
            <Clock className="w-8 h-8 mr-3" />
            Horas Planetárias
          </h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setMostrarConfig(!mostrarConfig)}
              className="aurora-btn-secondary flex items-center"
            >
              <Settings className="w-4 h-4 mr-2" />
              Configurar
            </button>
            <div className="text-purple-300 text-sm">
              <MapPin className="w-4 h-4 inline mr-1" />
              {configuracao.cidade}
            </div>
          </div>
        </div>

        <p className="aurora-text-muted mb-6">
          As Horas Planetárias dividem o dia e a noite em 24 períodos, cada um regido por um planeta. 
          Use este timing sagrado para potencializar seus rituais e práticas mágicas.
        </p>

        {/* Configuração */}
        <AnimatePresence>
          {mostrarConfig && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-purple-800/20 rounded-lg p-4 mb-6"
            >
              <h3 className="text-purple-300 font-medium mb-4">Configuração de Localização</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-purple-200 text-sm mb-2">Cidade</label>
                  <input
                    type="text"
                    value={configuracao.cidade}
                    onChange={(e) => setConfiguracao({...configuracao, cidade: e.target.value})}
                    className="w-full px-3 py-2 bg-purple-900/30 border border-purple-700/50 rounded text-purple-200"
                  />
                </div>
                <div>
                  <label className="block text-purple-200 text-sm mb-2">Fuso Horário</label>
                  <select
                    value={configuracao.timezone}
                    onChange={(e) => setConfiguracao({...configuracao, timezone: e.target.value})}
                    className="w-full px-3 py-2 bg-purple-900/30 border border-purple-700/50 rounded text-purple-200"
                  >
                    <option value="America/Sao_Paulo">Brasília (UTC-3)</option>
                    <option value="America/New_York">Nova York (UTC-5)</option>
                    <option value="Europe/London">Londres (UTC+0)</option>
                    <option value="Europe/Paris">Paris (UTC+1)</option>
                    <option value="Asia/Tokyo">Tóquio (UTC+9)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-purple-200 text-sm mb-2">Latitude</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={configuracao.latitude}
                    onChange={(e) => setConfiguracao({...configuracao, latitude: parseFloat(e.target.value)})}
                    className="w-full px-3 py-2 bg-purple-900/30 border border-purple-700/50 rounded text-purple-200"
                  />
                </div>
                <div>
                  <label className="block text-purple-200 text-sm mb-2">Longitude</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={configuracao.longitude}
                    onChange={(e) => setConfiguracao({...configuracao, longitude: parseFloat(e.target.value)})}
                    className="w-full px-3 py-2 bg-purple-900/30 border border-purple-700/50 rounded text-purple-200"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Seletor de Data */}
        <div className="flex items-center space-x-4 mb-6">
          <Calendar className="w-5 h-5 text-purple-400" />
          <input
            type="date"
            value={dataEscolhida.toISOString().split('T')[0]}
            onChange={(e) => setDataEscolhida(new Date(e.target.value))}
            className="px-3 py-2 bg-purple-900/30 border border-purple-700/50 rounded text-purple-200"
          />
          <div className="text-purple-300">
            Planeta regente: <span className="font-bold text-purple-100">{planetaRegenteDia}</span>
          </div>
        </div>
      </div>

      {/* Hora Planetária Atual */}
      {horaAtual && (
        <div className="aurora-card mb-6">
          <h2 className="aurora-title text-xl mb-4 flex items-center">
            <Star className="w-6 h-6 mr-2" />
            Hora Planetária Atual
          </h2>
          
          <div className={`flex items-center space-x-6 p-6 bg-gradient-to-r ${getPlanetaColor(horaAtual.planeta)} rounded-lg border`}>
            <div className="text-6xl">{horaAtual.simbolo}</div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-purple-100 mb-2">
                Hora de {horaAtual.planeta}
              </h3>
              <p className="text-purple-200 mb-2">
                {formatarHora(horaAtual.inicio)} - {formatarHora(horaAtual.fim)} 
                ({formatarDuracao(horaAtual.duracao)})
              </p>
              <p className="text-purple-300 mb-3">{horaAtual.energia}</p>
              <div className="flex flex-wrap gap-2">
                {horaAtual.rituais_favoraveis.slice(0, 4).map((ritual, index) => (
                  <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                    {ritual}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-purple-400 mb-1">
                {horaAtual.tipo === 'diurna' ? '☀️ Diurna' : '🌙 Noturna'}
              </div>
              <div className="text-lg font-bold text-purple-100">
                #{horaAtual.numero}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Timeline das Horas */}
      <div className="aurora-card mb-6">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <Clock className="w-6 h-6 mr-2" />
          Timeline do Dia
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Horas Diurnas */}
          <div>
            <h3 className="text-lg font-bold text-yellow-300 mb-4 flex items-center">
              <Sun className="w-5 h-5 mr-2" />
              Horas Diurnas (1-12)
            </h3>
            <div className="space-y-2">
              {horasHoje.filter(h => h.tipo === 'diurna').map((hora) => (
                <motion.div
                  key={hora.numero}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (hora.numero - 1) * 0.05 }}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    horaAtual?.numero === hora.numero 
                      ? `bg-gradient-to-r ${getPlanetaColor(hora.planeta)} border-2` 
                      : 'bg-purple-800/20 border-purple-700/30'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{hora.simbolo}</span>
                    <div>
                      <div className="font-medium text-purple-100">{hora.planeta}</div>
                      <div className="text-xs text-purple-400">
                        {formatarHora(hora.inicio)} - {formatarHora(hora.fim)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-purple-200">#{hora.numero}</div>
                    <div className="text-xs text-purple-400">{formatarDuracao(hora.duracao)}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Horas Noturnas */}
          <div>
            <h3 className="text-lg font-bold text-blue-300 mb-4 flex items-center">
              <Moon className="w-5 h-5 mr-2" />
              Horas Noturnas (13-24)
            </h3>
            <div className="space-y-2">
              {horasHoje.filter(h => h.tipo === 'noturna').map((hora) => (
                <motion.div
                  key={hora.numero}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (hora.numero - 13) * 0.05 }}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    horaAtual?.numero === hora.numero 
                      ? `bg-gradient-to-r ${getPlanetaColor(hora.planeta)} border-2` 
                      : 'bg-purple-800/20 border-purple-700/30'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{hora.simbolo}</span>
                    <div>
                      <div className="font-medium text-purple-100">{hora.planeta}</div>
                      <div className="text-xs text-purple-400">
                        {formatarHora(hora.inicio)} - {formatarHora(hora.fim)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-purple-200">#{hora.numero}</div>
                    <div className="text-xs text-purple-400">{formatarDuracao(hora.duracao)}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Guia de Correspondências */}
      <div className="aurora-card">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <Zap className="w-6 h-6 mr-2" />
          Correspondências Planetárias
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Object.entries(correspondenciasPlanetarias).map(([planeta, dados]) => (
            <motion.div
              key={planeta}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Object.keys(correspondenciasPlanetarias).indexOf(planeta) * 0.1 }}
              className={`bg-gradient-to-br ${getPlanetaColor(planeta)} backdrop-blur-sm border rounded-lg p-4`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-purple-100">{planeta}</h3>
                <span className="text-2xl">{dados.simbolo}</span>
              </div>
              
              <p className="text-purple-300 text-sm mb-3">{dados.energia}</p>
              
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-purple-400">Rituais:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {dados.rituais_favoraveis.slice(0, 3).map((ritual, index) => (
                      <span key={index} className="bg-purple-600/30 px-1 py-0.5 rounded text-purple-200">
                        {ritual}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <span className="text-purple-400">Cristais:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {dados.cristais.slice(0, 2).map((cristal, index) => (
                      <span key={index} className="bg-purple-700/30 px-1 py-0.5 rounded text-purple-300">
                        {cristal}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HorasPlanetarias;
