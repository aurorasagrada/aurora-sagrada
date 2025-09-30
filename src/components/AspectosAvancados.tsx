import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Circle, 
  Triangle, 
  Square, 
  Hexagon, 
  ChevronDown, 
  Info,
  Star,
  Clock,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { CalculosAstrologicosAvancados, Aspecto, PosicaoPlanetaria } from '../astro/calculosAvancadosExpandidos';

interface AspectosAvancadosProps {
  compact?: boolean;
}

const AspectosAvancados: React.FC<AspectosAvancadosProps> = ({ compact = false }) => {
  const [aspectos, setAspectos] = useState<Aspecto[]>([]);
  const [posicoes, setPosicoes] = useState<PosicaoPlanetaria[]>([]);
  const [filtroTipo, setFiltroTipo] = useState<string>('todos');
  const [filtroForca, setFiltroForca] = useState<number>(0);
  const [expandedAspect, setExpandedAspect] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const calculadora = new CalculosAstrologicosAvancados();

  useEffect(() => {
    const carregarDados = async () => {
      setLoading(true);
      try {
        const novasPosicoes = calculadora.calcularPosicoesCompletas(new Date());
        const novosAspectos = calculadora.calcularAspectos(novasPosicoes);
        
        setPosicoes(novasPosicoes);
        setAspectos(novosAspectos);
      } catch (error) {
        console.error('Erro ao carregar aspectos:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarDados();
    const interval = setInterval(carregarDados, 60000); // Atualiza a cada minuto
    return () => clearInterval(interval);
  }, []);

  const getAspectIcon = (tipo: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      'Conjunção': <Circle className="w-5 h-5" />,
      'Sextil': <Hexagon className="w-5 h-5" />,
      'Quadratura': <Square className="w-5 h-5" />,
      'Trígono': <Triangle className="w-5 h-5" />,
      'Oposição': <Circle className="w-5 h-5 fill-current" />,
      'Quincúncio': <Zap className="w-5 h-5" />,
      'Semisextil': <Star className="w-4 h-4" />,
      'Semiquadratura': <Square className="w-4 h-4" />,
      'Sesquiquadratura': <Square className="w-4 h-4" />
    };
    return icons[tipo] || <Circle className="w-5 h-5" />;
  };

  const getAspectColor = (tipo: string, forca: number) => {
    const baseColors: { [key: string]: string } = {
      'Conjunção': 'text-yellow-400',
      'Sextil': 'text-green-400',
      'Quadratura': 'text-red-400',
      'Trígono': 'text-blue-400',
      'Oposição': 'text-purple-400',
      'Quincúncio': 'text-orange-400',
      'Semisextil': 'text-cyan-400',
      'Semiquadratura': 'text-pink-400',
      'Sesquiquadratura': 'text-indigo-400'
    };
    
    const intensity = forca > 7 ? 'brightness-125' : forca > 4 ? 'brightness-100' : 'brightness-75';
    return `${baseColors[tipo] || 'text-gray-400'} ${intensity}`;
  };

  const getAspectNature = (tipo: string): 'harmonico' | 'tensao' | 'neutro' => {
    const harmonicos = ['Sextil', 'Trígono'];
    const tensao = ['Quadratura', 'Oposição', 'Semiquadratura', 'Sesquiquadratura'];
    
    if (harmonicos.includes(tipo)) return 'harmonico';
    if (tensao.includes(tipo)) return 'tensao';
    return 'neutro';
  };

  const aspectosFiltrados = aspectos.filter(aspecto => {
    const passaTipo = filtroTipo === 'todos' || aspecto.tipo === filtroTipo;
    const passaForca = aspecto.forca >= filtroForca;
    return passaTipo && passaForca;
  });

  const tiposUnicos = [...new Set(aspectos.map(a => a.tipo))];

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
            <Zap className="w-6 h-6 mr-2 text-yellow-400" />
            Aspectos Planetários Avançados
          </h3>
          <div className="flex items-center space-x-2 text-sm text-purple-300">
            <Clock className="w-4 h-4" />
            <span>Tempo Real</span>
          </div>
        </div>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-purple-300 mb-1">
              Tipo de Aspecto
            </label>
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="w-full px-3 py-2 bg-purple-800/50 border border-purple-600/50 rounded-lg text-purple-100 text-sm focus:outline-none focus:border-purple-400"
            >
              <option value="todos">Todos os Aspectos</option>
              {tiposUnicos.map(tipo => (
                <option key={tipo} value={tipo}>{tipo}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-purple-300 mb-1">
              Força Mínima
            </label>
            <select
              value={filtroForca}
              onChange={(e) => setFiltroForca(Number(e.target.value))}
              className="w-full px-3 py-2 bg-purple-800/50 border border-purple-600/50 rounded-lg text-purple-100 text-sm focus:outline-none focus:border-purple-400"
            >
              <option value={0}>Todos (0+)</option>
              <option value={3}>Moderados (3+)</option>
              <option value={6}>Fortes (6+)</option>
              <option value={8}>Muito Fortes (8+)</option>
            </select>
          </div>

          <div className="flex items-end">
            <div className="text-sm text-purple-300">
              <div className="flex items-center space-x-4">
                <span className="flex items-center">
                  <div className="w-3 h-3 bg-green-400 rounded-full mr-1"></div>
                  Harmônicos
                </span>
                <span className="flex items-center">
                  <div className="w-3 h-3 bg-red-400 rounded-full mr-1"></div>
                  Tensão
                </span>
                <span className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full mr-1"></div>
                  Neutros
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Estatísticas Rápidas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="bg-purple-800/30 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-purple-100">{aspectos.length}</div>
            <div className="text-xs text-purple-300">Total</div>
          </div>
          <div className="bg-green-800/30 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-green-100">
              {aspectos.filter(a => getAspectNature(a.tipo) === 'harmonico').length}
            </div>
            <div className="text-xs text-green-300">Harmônicos</div>
          </div>
          <div className="bg-red-800/30 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-red-100">
              {aspectos.filter(a => getAspectNature(a.tipo) === 'tensao').length}
            </div>
            <div className="text-xs text-red-300">Tensão</div>
          </div>
          <div className="bg-yellow-800/30 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-yellow-100">
              {aspectos.filter(a => a.exato).length}
            </div>
            <div className="text-xs text-yellow-300">Exatos</div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {aspectosFiltrados.length === 0 ? (
          <div className="text-center py-8">
            <Info className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <p className="text-purple-300">Nenhum aspecto encontrado com os filtros selecionados.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {aspectosFiltrados.map((aspecto, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="aurora-inner-card overflow-hidden"
              >
                <button
                  onClick={() => setExpandedAspect(expandedAspect === index ? null : index)}
                  className="w-full p-4 text-left flex items-center justify-between hover:bg-purple-800/20 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`${getAspectColor(aspecto.tipo, aspecto.forca)} flex-shrink-0`}>
                      {getAspectIcon(aspecto.tipo)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-purple-100">
                          {aspecto.planeta1} {aspecto.tipo} {aspecto.planeta2}
                        </span>
                        {aspecto.exato && (
                          <span className="px-2 py-1 bg-yellow-600/30 text-yellow-300 text-xs rounded-full">
                            EXATO
                          </span>
                        )}
                        {aspecto.aplicativo && (
                          <span className="px-2 py-1 bg-green-600/30 text-green-300 text-xs rounded-full">
                            APLICATIVO
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-purple-300 mt-1">
                        Orbe: {aspecto.orbe.toFixed(2)}° • Força: {aspecto.forca}/10
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        getAspectNature(aspecto.tipo) === 'harmonico' ? 'bg-green-400' :
                        getAspectNature(aspecto.tipo) === 'tensao' ? 'bg-red-400' : 'bg-yellow-400'
                      }`}></div>
                      
                      {aspecto.forca >= 8 && (
                        <AlertTriangle className="w-4 h-4 text-orange-400" />
                      )}
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: expandedAspect === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-purple-400" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {expandedAspect === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 pb-4"
                    >
                      <div className="border-t border-purple-700/50 pt-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-bold text-purple-200 mb-3 flex items-center">
                              <Info className="w-4 h-4 mr-2" />
                              Interpretação
                            </h4>
                            <p className="text-purple-300 text-sm leading-relaxed mb-4">
                              {aspecto.interpretacao}
                            </p>
                            
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span className="text-purple-400">Natureza:</span>
                                <span className={`font-medium ${
                                  getAspectNature(aspecto.tipo) === 'harmonico' ? 'text-green-300' :
                                  getAspectNature(aspecto.tipo) === 'tensao' ? 'text-red-300' : 'text-yellow-300'
                                }`}>
                                  {getAspectNature(aspecto.tipo) === 'harmonico' ? 'Harmônico' :
                                   getAspectNature(aspecto.tipo) === 'tensao' ? 'Tensão' : 'Neutro'}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-400">Movimento:</span>
                                <span className="text-purple-200">
                                  {aspecto.aplicativo ? 'Aplicativo (se aproximando)' : 
                                   aspecto.separativo ? 'Separativo (se afastando)' : 'Estático'}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-purple-400">Precisão:</span>
                                <span className="text-purple-200">
                                  {aspecto.exato ? 'Aspecto Exato' : `${aspecto.orbe.toFixed(2)}° de orbe`}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-bold text-purple-200 mb-3 flex items-center">
                              <TrendingUp className="w-4 h-4 mr-2" />
                              Força e Influência
                            </h4>
                            
                            <div className="mb-4">
                              <div className="flex justify-between text-sm mb-1">
                                <span className="text-purple-400">Intensidade</span>
                                <span className="text-purple-200">{aspecto.forca}/10</span>
                              </div>
                              <div className="w-full bg-purple-800/50 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full transition-all duration-500 ${
                                    aspecto.forca >= 8 ? 'bg-red-400' :
                                    aspecto.forca >= 6 ? 'bg-orange-400' :
                                    aspecto.forca >= 4 ? 'bg-yellow-400' : 'bg-green-400'
                                  }`}
                                  style={{ width: `${(aspecto.forca / 10) * 100}%` }}
                                ></div>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="bg-purple-800/30 rounded-lg p-3">
                                <h5 className="font-medium text-purple-200 mb-2">Recomendações</h5>
                                <ul className="text-sm text-purple-300 space-y-1">
                                  {getAspectNature(aspecto.tipo) === 'harmonico' ? (
                                    <>
                                      <li>• Aproveite as oportunidades</li>
                                      <li>• Desenvolva talentos naturais</li>
                                      <li>• Busque colaborações</li>
                                    </>
                                  ) : getAspectNature(aspecto.tipo) === 'tensao' ? (
                                    <>
                                      <li>• Trabalhe os desafios com paciência</li>
                                      <li>• Transforme tensões em crescimento</li>
                                      <li>• Pratique autocontrole</li>
                                    </>
                                  ) : (
                                    <>
                                      <li>• Mantenha equilíbrio</li>
                                      <li>• Observe mudanças sutis</li>
                                      <li>• Adapte-se conforme necessário</li>
                                    </>
                                  )}
                                </ul>
                              </div>
                            </div>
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

export default AspectosAvancados;
