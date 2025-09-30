import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Moon, 
  Star, 
  Gem, 
  Leaf, 
  Flame, 
  Crown, 
  Eye,
  ChevronDown,
  Clock,
  MapPin,
  Sparkles
} from 'lucide-react';
import { CalculosAstrologicosAvancados, MansaoLunar } from '../astro/calculosAvancadosExpandidos';

interface MansoesLunaresProps {
  compact?: boolean;
}

const MansoesLunares: React.FC<MansoesLunaresProps> = ({ compact = false }) => {
  const [mansaoAtual, setMansaoAtual] = useState<MansaoLunar | null>(null);
  const [todasMansoes, setTodasMansoes] = useState<MansaoLunar[]>([]);
  const [expandedMansion, setExpandedMansion] = useState<number | null>(null);
  const [filtroNatureza, setFiltroNatureza] = useState<string>('todas');
  const [filtroElemento, setFiltroElemento] = useState<string>('todos');
  const [loading, setLoading] = useState(true);

  const calculadora = new CalculosAstrologicosAvancados();

  useEffect(() => {
    const carregarDados = async () => {
      setLoading(true);
      try {
        // Simular posição lunar atual
        const longitudeLua = Math.random() * 360;
        const mansaoAtual = calculadora.calcularMansaoLunar(longitudeLua);
        setMansaoAtual(mansaoAtual);

        // Carregar todas as mansões (simulação)
        const mansoes = Array.from({ length: 28 }, (_, i) => 
          calculadora.calcularMansaoLunar(i * 12.857)
        );
        setTodasMansoes(mansoes);
      } catch (error) {
        console.error('Erro ao carregar mansões lunares:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarDados();
    const interval = setInterval(carregarDados, 300000); // Atualiza a cada 5 minutos
    return () => clearInterval(interval);
  }, []);

  const getNaturezaColor = (natureza: string) => {
    const colors = {
      'benefica': 'text-green-400 bg-green-400/20',
      'malefica': 'text-red-400 bg-red-400/20',
      'neutra': 'text-yellow-400 bg-yellow-400/20'
    };
    return colors[natureza as keyof typeof colors] || 'text-gray-400 bg-gray-400/20';
  };

  const getElementoIcon = (elemento: string) => {
    const icons = {
      'Fogo': <Flame className="w-4 h-4" />,
      'Terra': <Gem className="w-4 h-4" />,
      'Ar': <Eye className="w-4 h-4" />,
      'Água': <Moon className="w-4 h-4" />
    };
    return icons[elemento as keyof typeof icons] || <Star className="w-4 h-4" />;
  };

  const mansoesFiltradasCompletas = todasMansoes.filter(mansao => {
    const passaNatureza = filtroNatureza === 'todas' || mansao.natureza === filtroNatureza;
    const passaElemento = filtroElemento === 'todos' || mansao.elemento === filtroElemento;
    return passaNatureza && passaElemento;
  });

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
    <div className="space-y-6">
      {/* Mansão Atual */}
      {mansaoAtual && (
        <div className="aurora-card">
          <div className="p-6 border-b border-purple-700/50">
            <h3 className="aurora-title text-xl flex items-center mb-4">
              <Moon className="w-6 h-6 mr-2 text-blue-400" />
              Mansão Lunar Atual
              <div className="ml-auto flex items-center text-sm text-purple-300">
                <Clock className="w-4 h-4 mr-1" />
                Agora
              </div>
            </h3>
          </div>

          <div className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="aurora-inner-card p-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-2xl font-bold text-purple-100">
                      {mansaoAtual.numero}ª Mansão: {mansaoAtual.nome}
                    </h4>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getNaturezaColor(mansaoAtual.natureza)}`}>
                      {mansaoAtual.natureza}
                    </span>
                  </div>

                  <p className="text-purple-300 italic mb-4 text-lg">
                    {mansaoAtual.nomeArabico}
                  </p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-purple-400 flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        Posição:
                      </span>
                      <span className="text-purple-200">{mansaoAtual.grauInicio}° - {mansaoAtual.grauFim}°</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-purple-400 flex items-center">
                        <Star className="w-4 h-4 mr-2" />
                        Estrela Fixa:
                      </span>
                      <span className="text-purple-200">{mansaoAtual.estrelaFixa}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-purple-400 flex items-center">
                        {getElementoIcon(mansaoAtual.elemento)}
                        <span className="ml-2">Elemento:</span>
                      </span>
                      <span className="text-purple-200">{mansaoAtual.elemento}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-purple-400 flex items-center">
                        <Crown className="w-4 h-4 mr-2" />
                        Poder:
                      </span>
                      <span className="text-purple-200">{mansaoAtual.poder}</span>
                    </div>
                  </div>

                  <div className="bg-purple-800/30 rounded-lg p-4">
                    <h5 className="font-bold text-purple-200 mb-2">Interpretação Atual</h5>
                    <p className="text-purple-300 text-sm leading-relaxed">
                      {mansaoAtual.interpretacao}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-purple-800/30 rounded-lg p-4">
                    <h5 className="font-bold text-purple-200 mb-3 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Usos Mágicos
                    </h5>
                    <ul className="space-y-1">
                      {mansaoAtual.usosMagicos.map((uso, index) => (
                        <li key={index} className="text-purple-300 text-sm flex items-center">
                          <Star className="w-3 h-3 mr-2 text-yellow-400" />
                          {uso}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-purple-800/30 rounded-lg p-4">
                      <h5 className="font-bold text-purple-200 mb-2 flex items-center">
                        <Gem className="w-4 h-4 mr-2" />
                        Pedras
                      </h5>
                      <div className="space-y-1">
                        {mansaoAtual.pedras.map((pedra, index) => (
                          <div key={index} className="text-purple-300 text-sm">
                            {pedra}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-purple-800/30 rounded-lg p-4">
                      <h5 className="font-bold text-purple-200 mb-2 flex items-center">
                        <Leaf className="w-4 h-4 mr-2" />
                        Ervas
                      </h5>
                      <div className="space-y-1">
                        {mansaoAtual.ervas.map((erva, index) => (
                          <div key={index} className="text-purple-300 text-sm">
                            {erva}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-800/30 rounded-lg p-4">
                    <h5 className="font-bold text-purple-200 mb-2">Talismãs Tradicionais</h5>
                    <div className="space-y-1">
                      {mansaoAtual.talismans.map((talisma, index) => (
                        <div key={index} className="text-purple-300 text-sm">
                          • {talisma}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-purple-800/30 rounded-lg p-4">
                    <h5 className="font-bold text-purple-200 mb-2">Anjos Regentes</h5>
                    <div className="flex flex-wrap gap-2">
                      {mansaoAtual.anjos.map((anjo, index) => (
                        <span key={index} className="px-2 py-1 bg-yellow-600/30 text-yellow-300 text-sm rounded-full">
                          {anjo}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Todas as Mansões */}
      <div className="aurora-card">
        <div className="p-6 border-b border-purple-700/50">
          <h3 className="aurora-title text-xl flex items-center mb-4">
            <Star className="w-6 h-6 mr-2 text-yellow-400" />
            Todas as 28 Mansões Lunares
          </h3>

          {/* Filtros */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1">
                Natureza
              </label>
              <select
                value={filtroNatureza}
                onChange={(e) => setFiltroNatureza(e.target.value)}
                className="w-full px-3 py-2 bg-purple-800/50 border border-purple-600/50 rounded-lg text-purple-100 text-sm focus:outline-none focus:border-purple-400"
              >
                <option value="todas">Todas as Naturezas</option>
                <option value="benefica">Benéficas</option>
                <option value="malefica">Maléficas</option>
                <option value="neutra">Neutras</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1">
                Elemento
              </label>
              <select
                value={filtroElemento}
                onChange={(e) => setFiltroElemento(e.target.value)}
                className="w-full px-3 py-2 bg-purple-800/50 border border-purple-600/50 rounded-lg text-purple-100 text-sm focus:outline-none focus:border-purple-400"
              >
                <option value="todos">Todos os Elementos</option>
                <option value="Fogo">Fogo</option>
                <option value="Terra">Terra</option>
                <option value="Ar">Ar</option>
                <option value="Água">Água</option>
              </select>
            </div>

            <div className="flex items-end">
              <div className="text-sm text-purple-300">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center">
                    <div className="w-3 h-3 bg-green-400 rounded-full mr-1"></div>
                    Benéficas
                  </span>
                  <span className="flex items-center">
                    <div className="w-3 h-3 bg-red-400 rounded-full mr-1"></div>
                    Maléficas
                  </span>
                  <span className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full mr-1"></div>
                    Neutras
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-3">
            {mansoesFiltradasCompletas.map((mansao, index) => (
              <motion.div
                key={mansao.numero}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="aurora-inner-card overflow-hidden"
              >
                <button
                  onClick={() => setExpandedMansion(expandedMansion === mansao.numero ? null : mansao.numero)}
                  className="w-full p-4 text-left flex items-center justify-between hover:bg-purple-800/20 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-purple-600/30 rounded-full flex items-center justify-center">
                        <span className="text-purple-100 font-bold">{mansao.numero}</span>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-purple-100">
                          {mansao.nome}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs ${getNaturezaColor(mansao.natureza)}`}>
                          {mansao.natureza}
                        </span>
                        <div className="flex items-center text-purple-300">
                          {getElementoIcon(mansao.elemento)}
                          <span className="ml-1 text-xs">{mansao.elemento}</span>
                        </div>
                      </div>
                      <div className="text-sm text-purple-300">
                        {mansao.nomeArabico} • {mansao.estrelaFixa}
                      </div>
                    </div>

                    <div className="text-sm text-purple-400">
                      {mansao.grauInicio.toFixed(1)}° - {mansao.grauFim.toFixed(1)}°
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: expandedMansion === mansao.numero ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-purple-400" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {expandedMansion === mansao.numero && (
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
                            <h4 className="font-bold text-purple-200 mb-3">
                              Poder: {mansao.poder}
                            </h4>
                            <p className="text-purple-300 text-sm leading-relaxed mb-4">
                              {mansao.interpretacao}
                            </p>
                            
                            <div className="bg-purple-800/30 rounded-lg p-3">
                              <h5 className="font-medium text-purple-200 mb-2">Usos Mágicos</h5>
                              <ul className="text-sm text-purple-300 space-y-1">
                                {mansao.usosMagicos.slice(0, 3).map((uso, i) => (
                                  <li key={i}>• {uso}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                              <div className="bg-purple-800/30 rounded-lg p-3">
                                <h5 className="font-medium text-purple-200 mb-2 text-sm">Pedras</h5>
                                <div className="text-xs text-purple-300 space-y-1">
                                  {mansao.pedras.map((pedra, i) => (
                                    <div key={i}>{pedra}</div>
                                  ))}
                                </div>
                              </div>
                              
                              <div className="bg-purple-800/30 rounded-lg p-3">
                                <h5 className="font-medium text-purple-200 mb-2 text-sm">Ervas</h5>
                                <div className="text-xs text-purple-300 space-y-1">
                                  {mansao.ervas.map((erva, i) => (
                                    <div key={i}>{erva}</div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="bg-purple-800/30 rounded-lg p-3">
                              <h5 className="font-medium text-purple-200 mb-2 text-sm">Anjos</h5>
                              <div className="flex flex-wrap gap-1">
                                {mansao.anjos.map((anjo, i) => (
                                  <span key={i} className="px-2 py-1 bg-yellow-600/30 text-yellow-300 text-xs rounded">
                                    {anjo}
                                  </span>
                                ))}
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
        </div>
      </div>
    </div>
  );
};

export default MansoesLunares;
