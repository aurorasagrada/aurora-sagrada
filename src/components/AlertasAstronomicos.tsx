import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Calendar, Star, Moon, Sun, Zap, Eye, AlertTriangle, Info } from 'lucide-react';

interface EventoAstronomico {
  id: string;
  tipo: 'eclipse' | 'lua_cheia' | 'lua_nova' | 'retrogrado' | 'conjuncao' | 'oposicao' | 'estacao' | 'meteoro' | 'planeta_visivel';
  titulo: string;
  descricao: string;
  data: Date;
  duracao?: string;
  visibilidade?: string;
  importancia: 'baixa' | 'media' | 'alta' | 'critica';
  correspondencias: {
    signos_afetados?: string[];
    elementos?: string[];
    casas?: number[];
  };
  energia_magica: string;
  rituais_recomendados: string[];
  cuidados: string[];
  melhor_horario?: string;
  proxima_ocorrencia?: Date;
}

interface Alerta {
  id: string;
  evento: EventoAstronomico;
  tipo_alerta: 'agora' | 'hoje' | 'amanha' | 'semana' | 'mes';
  ativo: boolean;
  lido: boolean;
}

const AlertasAstronomicos: React.FC = () => {
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const [eventos, setEventos] = useState<EventoAstronomico[]>([]);
  const [filtroTipo, setFiltroTipo] = useState<string>('todos');
  const [filtroImportancia, setFiltroImportancia] = useState<string>('todas');
  const [mostrarApenasFuturos, setMostrarApenasFuturos] = useState(true);
  const [eventoSelecionado, setEventoSelecionado] = useState<EventoAstronomico | null>(null);

  // Base de dados de eventos astronômicos (2024-2025)
  const eventosAstronomicos: EventoAstronomico[] = [
    {
      id: 'eclipse_solar_2024_04_08',
      tipo: 'eclipse',
      titulo: 'Eclipse Solar Total',
      descricao: 'Eclipse solar total visível na América do Norte, com totalidade cruzando México, Estados Unidos e Canadá.',
      data: new Date('2024-04-08T18:17:00Z'),
      duracao: '4h 28m',
      visibilidade: 'América do Norte',
      importancia: 'critica',
      correspondencias: {
        signos_afetados: ['Áries'],
        elementos: ['Fogo'],
        casas: [1, 7]
      },
      energia_magica: 'Transformação profunda, novos começos, quebra de padrões, renovação total',
      rituais_recomendados: ['Banimento', 'Novos começos', 'Transformação pessoal', 'Quebra de vícios'],
      cuidados: ['Evitar decisões importantes', 'Não olhar diretamente', 'Meditar em local seguro'],
      melhor_horario: '2h antes até 2h depois da totalidade'
    },
    {
      id: 'lua_cheia_2024_03_25',
      tipo: 'lua_cheia',
      titulo: 'Lua Cheia em Libra',
      descricao: 'Lua cheia no signo de Libra, enfatizando relacionamentos, justiça e equilíbrio.',
      data: new Date('2024-03-25T07:00:00Z'),
      duracao: '3 dias',
      visibilidade: 'Global',
      importancia: 'alta',
      correspondencias: {
        signos_afetados: ['Libra', 'Áries'],
        elementos: ['Ar'],
        casas: [7, 1]
      },
      energia_magica: 'Harmonia, justiça, relacionamentos, equilíbrio, beleza',
      rituais_recomendados: ['Harmonia nos relacionamentos', 'Justiça', 'Beleza', 'Equilíbrio'],
      cuidados: ['Evitar conflitos', 'Buscar diplomacia', 'Não tomar decisões precipitadas'],
      melhor_horario: 'Meia-noite até 3h da manhã'
    },
    {
      id: 'mercurio_retrogrado_2024_04_01',
      tipo: 'retrogrado',
      titulo: 'Mercúrio Retrógrado em Áries',
      descricao: 'Mercúrio inicia movimento retrógrado em Áries, afetando comunicação e tecnologia.',
      data: new Date('2024-04-01T12:00:00Z'),
      duracao: '24 dias',
      visibilidade: 'Global',
      importancia: 'alta',
      correspondencias: {
        signos_afetados: ['Áries', 'Gêmeos', 'Virgem'],
        elementos: ['Fogo', 'Ar'],
        casas: [3, 6]
      },
      energia_magica: 'Revisão, reflexão, correção de erros, comunicação interna',
      rituais_recomendados: ['Reflexão', 'Revisão de projetos', 'Comunicação interna', 'Meditação'],
      cuidados: ['Backup de dados', 'Revisar contratos', 'Evitar compras eletrônicas', 'Comunicação clara'],
      melhor_horario: 'Durante todo o período retrógrado',
      proxima_ocorrencia: new Date('2024-07-15T12:00:00Z')
    },
    {
      id: 'conjuncao_jupiter_urano_2024_04_20',
      tipo: 'conjuncao',
      titulo: 'Conjunção Júpiter-Urano em Touro',
      descricao: 'Conjunção rara entre Júpiter e Urano no signo de Touro, trazendo mudanças revolucionárias.',
      data: new Date('2024-04-20T20:00:00Z'),
      duracao: '1 semana',
      visibilidade: 'Global',
      importancia: 'critica',
      correspondencias: {
        signos_afetados: ['Touro', 'Escorpião', 'Leão', 'Aquário'],
        elementos: ['Terra'],
        casas: [2, 8, 5, 11]
      },
      energia_magica: 'Revolução, inovação, abundância súbita, quebra de limitações',
      rituais_recomendados: ['Inovação', 'Abundância', 'Quebra de limitações', 'Revolução pessoal'],
      cuidados: ['Mudanças súbitas', 'Não resistir às transformações', 'Estar aberto ao novo'],
      melhor_horario: '3 dias antes e depois da conjunção exata'
    },
    {
      id: 'equinocio_outono_2024_03_20',
      tipo: 'estacao',
      titulo: 'Equinócio de Outono',
      descricao: 'Equinócio de outono no hemisfério sul, marcando o início da estação e equilíbrio entre dia e noite.',
      data: new Date('2024-03-20T03:06:00Z'),
      duracao: '1 dia',
      visibilidade: 'Global',
      importancia: 'alta',
      correspondencias: {
        signos_afetados: ['Libra'],
        elementos: ['Ar'],
        casas: [7]
      },
      energia_magica: 'Equilíbrio, harmonia, colheita, gratidão, preparação',
      rituais_recomendados: ['Equilíbrio', 'Gratidão', 'Colheita', 'Preparação para o inverno'],
      cuidados: ['Buscar equilíbrio', 'Agradecer conquistas', 'Preparar-se para introspecção'],
      melhor_horario: 'Nascer e pôr do sol'
    },
    {
      id: 'chuva_perseidas_2024_08_12',
      tipo: 'meteoro',
      titulo: 'Chuva de Meteoros Perseidas',
      descricao: 'Pico da chuva de meteoros Perseidas, com até 60 meteoros por hora.',
      data: new Date('2024-08-12T22:00:00Z'),
      duracao: '3 noites',
      visibilidade: 'Hemisfério Norte',
      importancia: 'media',
      correspondencias: {
        signos_afetados: ['Leão', 'Virgem'],
        elementos: ['Fogo', 'Terra']
      },
      energia_magica: 'Desejos, manifestação, conexão cósmica, inspiração',
      rituais_recomendados: ['Pedidos', 'Manifestação', 'Conexão estelar', 'Inspiração'],
      cuidados: ['Observar em local escuro', 'Fazer pedidos conscientes', 'Meditar sob as estrelas'],
      melhor_horario: '22h às 4h da manhã'
    },
    {
      id: 'venus_visivel_2024_05_15',
      tipo: 'planeta_visivel',
      titulo: 'Vênus como Estrela da Manhã',
      descricao: 'Vênus atinge máxima elongação oeste, sendo facilmente visível antes do amanhecer.',
      data: new Date('2024-05-15T06:00:00Z'),
      duracao: '2 meses',
      visibilidade: 'Global',
      importancia: 'media',
      correspondencias: {
        signos_afetados: ['Touro', 'Libra'],
        elementos: ['Terra', 'Ar']
      },
      energia_magica: 'Amor, beleza, harmonia, relacionamentos, arte',
      rituais_recomendados: ['Amor', 'Beleza', 'Arte', 'Relacionamentos', 'Autoestima'],
      cuidados: ['Observar antes do amanhecer', 'Trabalhar com energia venusiana'],
      melhor_horario: '1h antes do amanhecer'
    }
  ];

  // Gerar eventos futuros baseados em padrões
  const gerarEventosFuturos = (): EventoAstronomico[] => {
    const eventosFuturos = [...eventosAstronomicos];
    const hoje = new Date();
    
    // Gerar luas cheias e novas para os próximos 12 meses
    for (let i = 0; i < 12; i++) {
      const dataLuaCheia = new Date(hoje);
      dataLuaCheia.setMonth(hoje.getMonth() + i);
      dataLuaCheia.setDate(15); // Aproximação
      
      const dataLuaNova = new Date(hoje);
      dataLuaNova.setMonth(hoje.getMonth() + i);
      dataLuaNova.setDate(1); // Aproximação
      
      eventosFuturos.push({
        id: `lua_cheia_${dataLuaCheia.getFullYear()}_${dataLuaCheia.getMonth() + 1}`,
        tipo: 'lua_cheia',
        titulo: `Lua Cheia de ${dataLuaCheia.toLocaleDateString('pt-BR', { month: 'long' })}`,
        descricao: 'Lua cheia mensal, momento de culminação e manifestação.',
        data: dataLuaCheia,
        duracao: '3 dias',
        visibilidade: 'Global',
        importancia: 'media',
        correspondencias: {},
        energia_magica: 'Manifestação, culminação, poder lunar, intuição',
        rituais_recomendados: ['Manifestação', 'Carga de cristais', 'Rituais lunares'],
        cuidados: ['Energia intensa', 'Emoções amplificadas'],
        melhor_horario: 'Meia-noite'
      });
      
      eventosFuturos.push({
        id: `lua_nova_${dataLuaNova.getFullYear()}_${dataLuaNova.getMonth() + 1}`,
        tipo: 'lua_nova',
        titulo: `Lua Nova de ${dataLuaNova.toLocaleDateString('pt-BR', { month: 'long' })}`,
        descricao: 'Lua nova mensal, momento de novos começos e intenções.',
        data: dataLuaNova,
        duracao: '3 dias',
        visibilidade: 'Global',
        importancia: 'media',
        correspondencias: {},
        energia_magica: 'Novos começos, intenções, plantio de sementes',
        rituais_recomendados: ['Novos começos', 'Definir intenções', 'Planejamento'],
        cuidados: ['Energia sutil', 'Momento de introspecção'],
        melhor_horario: 'Meia-noite'
      });
    }
    
    return eventosFuturos.sort((a, b) => a.data.getTime() - b.data.getTime());
  };

  // Gerar alertas baseados nos eventos
  const gerarAlertas = (eventos: EventoAstronomico[]): Alerta[] => {
    const hoje = new Date();
    const alertasGerados: Alerta[] = [];
    
    eventos.forEach(evento => {
      const diasAteEvento = Math.ceil((evento.data.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));
      
      let tipoAlerta: Alerta['tipo_alerta'] = 'mes';
      
      if (diasAteEvento === 0) tipoAlerta = 'agora';
      else if (diasAteEvento === 1) tipoAlerta = 'amanha';
      else if (diasAteEvento <= 7) tipoAlerta = 'semana';
      else if (diasAteEvento <= 30) tipoAlerta = 'mes';
      
      if (diasAteEvento >= 0 && diasAteEvento <= 30) {
        alertasGerados.push({
          id: `alerta_${evento.id}`,
          evento,
          tipo_alerta: tipoAlerta,
          ativo: true,
          lido: false
        });
      }
    });
    
    return alertasGerados.sort((a, b) => a.evento.data.getTime() - b.evento.data.getTime());
  };

  // Inicializar eventos e alertas
  useEffect(() => {
    const todosEventos = gerarEventosFuturos();
    setEventos(todosEventos);
    setAlertas(gerarAlertas(todosEventos));
  }, []);

  // Filtrar eventos
  const eventosFiltrados = eventos.filter(evento => {
    const hoje = new Date();
    const isFuturo = evento.data >= hoje;
    
    const matchesTipo = filtroTipo === 'todos' || evento.tipo === filtroTipo;
    const matchesImportancia = filtroImportancia === 'todas' || evento.importancia === filtroImportancia;
    const matchesTempo = !mostrarApenasFuturos || isFuturo;
    
    return matchesTipo && matchesImportancia && matchesTempo;
  });

  const getImportanciaColor = (importancia: string): string => {
    switch (importancia) {
      case 'critica': return 'from-red-600/20 to-orange-600/20 border-red-500/30';
      case 'alta': return 'from-yellow-600/20 to-orange-600/20 border-yellow-500/30';
      case 'media': return 'from-blue-600/20 to-purple-600/20 border-blue-500/30';
      case 'baixa': return 'from-gray-600/20 to-slate-600/20 border-gray-500/30';
      default: return 'from-purple-600/20 to-pink-600/20 border-purple-500/30';
    }
  };

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case 'eclipse': return '🌑';
      case 'lua_cheia': return '🌕';
      case 'lua_nova': return '🌑';
      case 'retrogrado': return '↩️';
      case 'conjuncao': return '🤝';
      case 'oposicao': return '↔️';
      case 'estacao': return '🍂';
      case 'meteoro': return '☄️';
      case 'planeta_visivel': return '🪐';
      default: return '⭐';
    }
  };

  const getImportanciaIcon = (importancia: string) => {
    switch (importancia) {
      case 'critica': return <AlertTriangle className="w-4 h-4 text-red-400" />;
      case 'alta': return <Zap className="w-4 h-4 text-yellow-400" />;
      case 'media': return <Info className="w-4 h-4 text-blue-400" />;
      case 'baixa': return <Eye className="w-4 h-4 text-gray-400" />;
      default: return <Star className="w-4 h-4 text-purple-400" />;
    }
  };

  const formatarDataEvento = (data: Date): string => {
    const hoje = new Date();
    const diasAte = Math.ceil((data.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diasAte === 0) return 'Hoje';
    if (diasAte === 1) return 'Amanhã';
    if (diasAte > 0 && diasAte <= 7) return `Em ${diasAte} dias`;
    
    return data.toLocaleDateString('pt-BR', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const alertasAtivos = alertas.filter(a => a.ativo && !a.lido);

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Cabeçalho */}
      <div className="aurora-card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="aurora-title text-3xl flex items-center">
            <Bell className="w-8 h-8 mr-3" />
            Alertas Astronômicos
          </h1>
          <div className="flex items-center space-x-4">
            <div className="text-purple-300 text-sm">
              {alertasAtivos.length} alertas ativos
            </div>
            <div className="text-purple-400 text-sm">
              {eventosFiltrados.length} eventos
            </div>
          </div>
        </div>

        <p className="aurora-text-muted mb-6">
          Mantenha-se informado sobre eventos astronômicos importantes que afetam a energia mágica e espiritual. 
          Receba alertas personalizados para otimizar seus rituais e práticas.
        </p>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <select
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            <option value="todos">Todos os Tipos</option>
            <option value="eclipse">Eclipses</option>
            <option value="lua_cheia">Luas Cheias</option>
            <option value="lua_nova">Luas Novas</option>
            <option value="retrogrado">Retrógrados</option>
            <option value="conjuncao">Conjunções</option>
            <option value="estacao">Estações</option>
            <option value="meteoro">Meteoros</option>
          </select>
          
          <select
            value={filtroImportancia}
            onChange={(e) => setFiltroImportancia(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            <option value="todas">Todas as Importâncias</option>
            <option value="critica">Crítica</option>
            <option value="alta">Alta</option>
            <option value="media">Média</option>
            <option value="baixa">Baixa</option>
          </select>
          
          <label className="flex items-center space-x-2 text-purple-200">
            <input
              type="checkbox"
              checked={mostrarApenasFuturos}
              onChange={(e) => setMostrarApenasFuturos(e.target.checked)}
              className="rounded border-purple-700 bg-purple-900/30"
            />
            <span>Apenas eventos futuros</span>
          </label>
        </div>
      </div>

      {/* Alertas Urgentes */}
      {alertasAtivos.length > 0 && (
        <div className="aurora-card mb-6">
          <h2 className="aurora-title text-xl mb-4 flex items-center">
            <Bell className="w-6 h-6 mr-2 text-red-400" />
            Alertas Urgentes
          </h2>
          
          <div className="space-y-3">
            {alertasAtivos.slice(0, 3).map((alerta) => (
              <motion.div
                key={alerta.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-center justify-between p-4 rounded-lg border ${getImportanciaColor(alerta.evento.importancia)}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{getTipoIcon(alerta.evento.tipo)}</div>
                  <div>
                    <h3 className="font-bold text-purple-100">{alerta.evento.titulo}</h3>
                    <p className="text-purple-300 text-sm">{formatarDataEvento(alerta.evento.data)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getImportanciaIcon(alerta.evento.importancia)}
                  <button
                    onClick={() => setEventoSelecionado(alerta.evento)}
                    className="aurora-btn-secondary text-sm"
                  >
                    Ver Detalhes
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Lista de Eventos */}
      <div className="aurora-card">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <Calendar className="w-6 h-6 mr-2" />
          Próximos Eventos
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {eventosFiltrados.slice(0, 12).map((evento) => (
            <motion.div
              key={evento.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: eventosFiltrados.indexOf(evento) * 0.05 }}
              className={`bg-gradient-to-br ${getImportanciaColor(evento.importancia)} backdrop-blur-sm border rounded-lg p-4 cursor-pointer hover:scale-105 transition-all duration-300`}
              onClick={() => setEventoSelecionado(evento)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="text-3xl">{getTipoIcon(evento.tipo)}</div>
                <div className="flex items-center space-x-1">
                  {getImportanciaIcon(evento.importancia)}
                  <span className="text-xs text-purple-400 capitalize">{evento.importancia}</span>
                </div>
              </div>
              
              <h3 className="font-bold text-purple-100 mb-2">{evento.titulo}</h3>
              <p className="text-purple-300 text-sm mb-3 line-clamp-2">{evento.descricao}</p>
              
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-purple-400">Data:</span>
                  <span className="text-purple-200">{formatarDataEvento(evento.data)}</span>
                </div>
                
                {evento.duracao && (
                  <div className="flex items-center justify-between">
                    <span className="text-purple-400">Duração:</span>
                    <span className="text-purple-200">{evento.duracao}</span>
                  </div>
                )}
                
                {evento.visibilidade && (
                  <div className="flex items-center justify-between">
                    <span className="text-purple-400">Visibilidade:</span>
                    <span className="text-purple-200">{evento.visibilidade}</span>
                  </div>
                )}
              </div>
              
              <div className="mt-3 pt-3 border-t border-purple-700/30">
                <div className="flex flex-wrap gap-1">
                  {evento.rituais_recomendados.slice(0, 2).map((ritual, index) => (
                    <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                      {ritual}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal do Evento Selecionado */}
      <AnimatePresence>
        {eventoSelecionado && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setEventoSelecionado(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="aurora-card max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="text-6xl">{getTipoIcon(eventoSelecionado.tipo)}</div>
                  <div>
                    <h2 className="aurora-title text-3xl">{eventoSelecionado.titulo}</h2>
                    <p className="text-purple-300 text-lg">{formatarDataEvento(eventoSelecionado.data)}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      {getImportanciaIcon(eventoSelecionado.importancia)}
                      <span className="bg-purple-600/30 px-2 py-1 rounded text-purple-200 text-sm capitalize">
                        {eventoSelecionado.importancia}
                      </span>
                      <span className="bg-blue-600/30 px-2 py-1 rounded text-blue-200 text-sm capitalize">
                        {eventoSelecionado.tipo.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setEventoSelecionado(null)}
                  className="text-purple-400 hover:text-purple-200 text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Descrição */}
              <div className="mb-6">
                <h3 className="aurora-title text-lg mb-3">Descrição</h3>
                <p className="aurora-text-muted">{eventoSelecionado.descricao}</p>
              </div>

              {/* Informações Técnicas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">Informações Técnicas</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-purple-400">Data e Hora:</span>
                      <span className="text-purple-200">
                        {eventoSelecionado.data.toLocaleString('pt-BR')}
                      </span>
                    </div>
                    {eventoSelecionado.duracao && (
                      <div className="flex justify-between">
                        <span className="text-purple-400">Duração:</span>
                        <span className="text-purple-200">{eventoSelecionado.duracao}</span>
                      </div>
                    )}
                    {eventoSelecionado.visibilidade && (
                      <div className="flex justify-between">
                        <span className="text-purple-400">Visibilidade:</span>
                        <span className="text-purple-200">{eventoSelecionado.visibilidade}</span>
                      </div>
                    )}
                    {eventoSelecionado.melhor_horario && (
                      <div className="flex justify-between">
                        <span className="text-purple-400">Melhor Horário:</span>
                        <span className="text-purple-200">{eventoSelecionado.melhor_horario}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">Correspondências Astrológicas</h4>
                  <div className="space-y-3">
                    {eventoSelecionado.correspondencias.signos_afetados && (
                      <div>
                        <span className="text-purple-400 text-sm">Signos Afetados:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {eventoSelecionado.correspondencias.signos_afetados.map((signo, index) => (
                            <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                              {signo}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {eventoSelecionado.correspondencias.elementos && (
                      <div>
                        <span className="text-purple-400 text-sm">Elementos:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {eventoSelecionado.correspondencias.elementos.map((elemento, index) => (
                            <span key={index} className="text-xs bg-blue-600/30 px-2 py-1 rounded text-blue-200">
                              {elemento}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {eventoSelecionado.correspondencias.casas && (
                      <div>
                        <span className="text-purple-400 text-sm">Casas Astrológicas:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {eventoSelecionado.correspondencias.casas.map((casa, index) => (
                            <span key={index} className="text-xs bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                              {casa}ª Casa
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Energia Mágica */}
              <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-4 mb-6">
                <h4 className="text-blue-300 font-medium mb-2 flex items-center">
                  <Zap className="w-4 h-4 mr-2" />
                  Energia Mágica
                </h4>
                <p className="text-blue-200 text-sm">{eventoSelecionado.energia_magica}</p>
              </div>

              {/* Rituais e Cuidados */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-green-800/20 border border-green-600/30 rounded-lg p-4">
                  <h4 className="text-green-300 font-medium mb-3">Rituais Recomendados</h4>
                  <div className="flex flex-wrap gap-2">
                    {eventoSelecionado.rituais_recomendados.map((ritual, index) => (
                      <span key={index} className="text-xs bg-green-600/30 px-2 py-1 rounded text-green-200">
                        {ritual}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-orange-800/20 border border-orange-600/30 rounded-lg p-4">
                  <h4 className="text-orange-300 font-medium mb-3">Cuidados Especiais</h4>
                  <ul className="space-y-1">
                    {eventoSelecionado.cuidados.map((cuidado, index) => (
                      <li key={index} className="text-orange-200 text-sm flex items-center">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
                        {cuidado}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AlertasAstronomicos;
