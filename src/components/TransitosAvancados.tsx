import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Orbit, 
  Calendar, 
  TrendingUp, 
  AlertCircle, 
  Clock, 
  Target,
  ChevronDown,
  Filter,
  Star,
  Zap,
  Shield,
  Heart,
  Briefcase,
  Brain
} from 'lucide-react';
import { CalculosAstrologicosAvancados, TransitoPlanetario, PosicaoPlanetaria } from '../astro/calculosAvancadosExpandidos';

interface TransitosAvancadosProps {
  compact?: boolean;
  dataNascimento?: Date;
}

const TransitosAvancados: React.FC<TransitosAvancadosProps> = ({ 
  compact = false, 
  dataNascimento = new Date('1990-01-01') 
}) => {
  const [transitos, setTransitos] = useState<TransitoPlanetario[]>([]);
  const [posicoes, setPosicoes] = useState<PosicaoPlanetaria[]>([]);
  const [filtroIntensidade, setFiltroIntensidade] = useState<number>(0);
  const [filtroPlaneta, setFiltroPlaneta] = useState<string>('todos');
  const [filtroAspecto, setFiltroAspecto] = useState<string>('todos');
  const [expandedTransit, setExpandedTransit] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const calculadora = new CalculosAstrologicosAvancados();

  useEffect(() => {
    const carregarDados = async () => {
      setLoading(true);
      try {
        const novasPosicoes = calculadora.calcularPosicoesCompletas(new Date());
        const novosTransitos = calculadora.calcularTransitos(novasPosicoes, dataNascimento);
        
        setPosicoes(novasPosicoes);
        setTransitos(novosTransitos);
      } catch (error) {
        console.error('Erro ao carregar trânsitos:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarDados();
    const interval = setInterval(carregarDados, 300000); // Atualiza a cada 5 minutos
    return () => clearInterval(interval);
  }, [dataNascimento]);

  const getIntensidadeColor = (intensidade: number) => {
    if (intensidade >= 8) return 'text-red-400 bg-red-400/20';
    if (intensidade >= 6) return 'text-orange-400 bg-orange-400/20';
    if (intensidade >= 4) return 'text-yellow-400 bg-yellow-400/20';
    return 'text-green-400 bg-green-400/20';
  };

  const getIntensidadeIcon = (intensidade: number) => {
    if (intensidade >= 8) return <AlertCircle className="w-4 h-4" />;
    if (intensidade >= 6) return <Zap className="w-4 h-4" />;
    if (intensidade >= 4) return <Star className="w-4 h-4" />;
    return <Target className="w-4 h-4" />;
  };

  const getPlanetaIcon = (planeta: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      'Sol': <div className="w-4 h-4 bg-yellow-400 rounded-full"></div>,
      'Lua': <div className="w-4 h-4 bg-blue-300 rounded-full"></div>,
      'Mercúrio': <div className="w-4 h-4 bg-gray-400 rounded-full"></div>,
      'Vênus': <div className="w-4 h-4 bg-pink-400 rounded-full"></div>,
      'Marte': <div className="w-4 h-4 bg-red-400 rounded-full"></div>,
      'Júpiter': <div className="w-4 h-4 bg-orange-400 rounded-full"></div>,
      'Saturno': <div className="w-4 h-4 bg-purple-400 rounded-full"></div>,
      'Urano': <div className="w-4 h-4 bg-cyan-400 rounded-full"></div>,
      'Netuno': <div className="w-4 h-4 bg-blue-500 rounded-full"></div>,
      'Plutão': <div className="w-4 h-4 bg-indigo-400 rounded-full"></div>
    };
    return icons[planeta] || <div className="w-4 h-4 bg-gray-400 rounded-full"></div>;
  };

  const getAreaIcon = (planeta: string) => {
    const areas: { [key: string]: React.ReactNode } = {
      'Sol': <Star className="w-4 h-4" />,
      'Lua': <Heart className="w-4 h-4" />,
      'Mercúrio': <Brain className="w-4 h-4" />,
      'Vênus': <Heart className="w-4 h-4" />,
      'Marte': <Zap className="w-4 h-4" />,
      'Júpiter': <TrendingUp className="w-4 h-4" />,
      'Saturno': <Briefcase className="w-4 h-4" />,
      'Urano': <Zap className="w-4 h-4" />,
      'Netuno': <Star className="w-4 h-4" />,
      'Plutão': <Shield className="w-4 h-4" />
    };
    return areas[planeta] || <Star className="w-4 h-4" />;
  };

  const formatarData = (data: Date) => {
    return data.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calcularDiasRestantes = (data: Date) => {
    const agora = new Date();
    const diferenca = data.getTime() - agora.getTime();
    const dias = Math.ceil(diferenca / (1000 * 60 * 60 * 24));
    
    if (dias < 0) return 'Passou';
    if (dias === 0) return 'Hoje';
    if (dias === 1) return 'Amanhã';
    return `${dias} dias`;
  };

  const transitosFiltrados = transitos.filter(transito => {
    const passaIntensidade = transito.intensidade >= filtroIntensidade;
    const passaPlaneta = filtroPlaneta === 'todos' || transito.planetaTransitante === filtroPlaneta;
    const passaAspecto = filtroAspecto === 'todos' || transito.tipoAspecto === filtroAspecto;
    return passaIntensidade && passaPlaneta && passaAspecto;
  });

  const planetasUnicos = [...new Set(transitos.map(t => t.planetaTransitante))];
  const aspectosUnicos = [...new Set(transitos.map(t => t.tipoAspecto))];

  if (loading) {
    return (
      <div className="aurora-card p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-purple-600/30 rounded w-1/3"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-4 bg-purple-600/20 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="aurora-card">
      <div className="p-6 border-b border-purple-700/50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="aurora-title text-xl flex items-center">
            <Orbit className="w-6 h-6 mr-2 text-blue-400" />
            Trânsitos Planetários Avançados
          </h3>
          <div className="flex items-center space-x-2 text-sm text-purple-300">
            <Calendar className="w-4 h-4" />
            <span>Próximos 30 dias</span>
          </div>
        </div>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-purple-300 mb-1">
              Planeta Transitante
            </label>
            <select
              value={filtroPlaneta}
              onChange={(e) => setFiltroPlaneta(e.target.value)}
              className="w-full px-3 py-2 bg-purple-800/50 border border-purple-600/50 rounded-lg text-purple-100 text-sm focus:outline-none focus:border-purple-400"
            >
              <option value="todos">Todos os Planetas</option>
              {planetasUnicos.map(planeta => (
                <option key={planeta} value={planeta}>{planeta}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-purple-300 mb-1">
              Tipo de Aspecto
            </label>
            <select
              value={filtroAspecto}
              onChange={(e) => setFiltroAspecto(e.target.value)}
              className="w-full px-3 py-2 bg-purple-800/50 border border-purple-600/50 rounded-lg text-purple-100 text-sm focus:outline-none focus:border-purple-400"
            >
              <option value="todos">Todos os Aspectos</option>
              {aspectosUnicos.map(aspecto => (
                <option key={aspecto} value={aspecto}>{aspecto}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-purple-300 mb-1">
              Intensidade Mínima
            </label>
            <select
              value={filtroIntensidade}
              onChange={(e) => setFiltroIntensidade(Number(e.target.value))}
              className="w-full px-3 py-2 bg-purple-800/50 border border-purple-600/50 rounded-lg text-purple-100 text-sm focus:outline-none focus:border-purple-400"
            >
              <option value={0}>Todos (0+)</option>
              <option value={3}>Moderados (3+)</option>
              <option value={6}>Intensos (6+)</option>
              <option value={8}>Muito Intensos (8+)</option>
            </select>
          </div>

          <div className="flex items-end">
            <div className="text-sm text-purple-300">
              <div className="flex items-center space-x-3">
                <span className="flex items-center">
                  <div className="w-3 h-3 bg-green-400 rounded-full mr-1"></div>
                  Suave
                </span>
                <span className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full mr-1"></div>
                  Moderado
                </span>
                <span className="flex items-center">
                  <div className="w-3 h-3 bg-red-400 rounded-full mr-1"></div>
                  Intenso
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="bg-purple-800/30 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-purple-100">{transitos.length}</div>
            <div className="text-xs text-purple-300">Total</div>
          </div>
          <div className="bg-red-800/30 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-red-100">
              {transitos.filter(t => t.intensidade >= 8).length}
            </div>
            <div className="text-xs text-red-300">Muito Intensos</div>
          </div>
          <div className="bg-yellow-800/30 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-yellow-100">
              {transitos.filter(t => t.orbeAtual < 1).length}
            </div>
            <div className="text-xs text-yellow-300">Exatos</div>
          </div>
          <div className="bg-blue-800/30 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-blue-100">
              {transitos.filter(t => calcularDiasRestantes(t.dataExata) === 'Hoje').length}
            </div>
            <div className="text-xs text-blue-300">Hoje</div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {transitosFiltrados.length === 0 ? (
          <div className="text-center py-8">
            <Filter className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <p className="text-purple-300">Nenhum trânsito encontrado com os filtros selecionados.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transitosFiltrados.map((transito, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="aurora-inner-card overflow-hidden"
              >
                <button
                  onClick={() => setExpandedTransit(expandedTransit === index ? null : index)}
                  className="w-full p-4 text-left flex items-center justify-between hover:bg-purple-800/20 transition-colors"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="flex items-center space-x-2">
                      {getPlanetaIcon(transito.planetaTransitante)}
                      <span className="text-purple-200 font-medium">
                        {transito.planetaTransitante}
                      </span>
                    </div>

                    <div className="text-purple-300">
                      {transito.tipoAspecto}
                    </div>

                    <div className="flex items-center space-x-2">
                      {getPlanetaIcon(transito.planetaNatal)}
                      <span className="text-purple-200">
                        {transito.planetaNatal} Natal
                      </span>
                    </div>

                    <div className="flex items-center space-x-2 ml-auto">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getIntensidadeColor(transito.intensidade)}`}>
                        {getIntensidadeIcon(transito.intensidade)}
                        <span className="ml-1">{transito.intensidade}/10</span>
                      </span>

                      <div className="text-sm text-purple-400">
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {calcularDiasRestantes(transito.dataExata)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: expandedTransit === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-purple-400" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {expandedTransit === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 pb-4"
                    >
                      <div className="border-t border-purple-700/50 pt-4">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-bold text-purple-200 mb-3 flex items-center">
                              <Target className="w-4 h-4 mr-2" />
                              Detalhes do Trânsito
                            </h4>
                            
                            <div className="space-y-3 mb-4">
                              <div className="flex justify-between items-center">
                                <span className="text-purple-400">Data Exata:</span>
                                <span className="text-purple-200">{formatarData(transito.dataExata)}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-purple-400">Orbe Atual:</span>
                                <span className="text-purple-200">{transito.orbeAtual.toFixed(2)}°</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-purple-400">Duração:</span>
                                <span className="text-purple-200">{transito.duracao}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-purple-400">Intensidade:</span>
                                <div className="flex items-center space-x-2">
                                  <div className="w-20 bg-purple-800/50 rounded-full h-2">
                                    <div 
                                      className={`h-2 rounded-full transition-all duration-500 ${
                                        transito.intensidade >= 8 ? 'bg-red-400' :
                                        transito.intensidade >= 6 ? 'bg-orange-400' :
                                        transito.intensidade >= 4 ? 'bg-yellow-400' : 'bg-green-400'
                                      }`}
                                      style={{ width: `${(transito.intensidade / 10) * 100}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-purple-200 text-sm">{transito.intensidade}/10</span>
                                </div>
                              </div>
                            </div>

                            <div className="bg-purple-800/30 rounded-lg p-4">
                              <h5 className="font-bold text-purple-200 mb-2">Interpretação</h5>
                              <p className="text-purple-300 text-sm leading-relaxed">
                                {transito.interpretacao}
                              </p>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-bold text-purple-200 mb-3 flex items-center">
                              <TrendingUp className="w-4 h-4 mr-2" />
                              Recomendações Práticas
                            </h4>
                            
                            <div className="space-y-3">
                              {transito.recomendacoes.map((recomendacao, i) => (
                                <div key={i} className="bg-purple-800/30 rounded-lg p-3">
                                  <div className="flex items-start space-x-2">
                                    {getAreaIcon(transito.planetaTransitante)}
                                    <span className="text-purple-300 text-sm leading-relaxed">
                                      {recomendacao}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="mt-4 bg-purple-800/30 rounded-lg p-4">
                              <h5 className="font-bold text-purple-200 mb-2">Áreas de Influência</h5>
                              <div className="flex flex-wrap gap-2">
                                {['Identidade', 'Emoções', 'Comunicação', 'Relacionamentos', 'Ação', 'Expansão', 'Disciplina', 'Inovação', 'Espiritualidade', 'Transformação']
                                  .filter((_, i) => i < 3 + Math.floor(transito.intensidade / 3))
                                  .map((area, i) => (
                                    <span key={i} className="px-2 py-1 bg-blue-600/30 text-blue-300 text-xs rounded-full">
                                      {area}
                                    </span>
                                  ))}
                              </div>
                            </div>

                            {transito.intensidade >= 7 && (
                              <div className="mt-4 bg-red-800/20 border border-red-600/30 rounded-lg p-4">
                                <div className="flex items-center mb-2">
                                  <AlertCircle className="w-4 h-4 text-red-400 mr-2" />
                                  <h5 className="font-bold text-red-300">Atenção Especial</h5>
                                </div>
                                <p className="text-red-200 text-sm">
                                  Este é um trânsito de alta intensidade. Dedique tempo extra para 
                                  reflexão e planejamento. Evite decisões impulsivas e busque 
                                  orientação se necessário.
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TransitosAvancados;
