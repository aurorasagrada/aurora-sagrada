import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Search, Sparkles, Sun, Moon, Flame, Droplets, Wind, Mountain } from 'lucide-react';

interface SignoZodiacal {
  id: string;
  nome: string;
  simbolo: string;
  elemento: string;
  modalidade: string;
  planeta: string;
  periodo: string;
  caracteristicas: string[];
  correspondencias: {
    cristais: string[];
    ervas: string[];
    cores: string[];
    incensos: string[];
    metais: string[];
  };
  magia: {
    rituais: string[];
    timing: string;
    invocacao: string;
    mantra: string;
  };
  anatomia: string[];
  tarot: string;
}

const ZodiacalEstavel: React.FC = () => {
  const [selectedSign, setSelectedSign] = useState<SignoZodiacal | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedElement, setSelectedElement] = useState<string>('todos');

  // Dados estáticos dos signos zodiacais
  const signosZodiacais: SignoZodiacal[] = [
    {
      id: 'aries',
      nome: 'Áries',
      simbolo: '♈',
      elemento: 'Fogo',
      modalidade: 'Cardeal',
      planeta: 'Marte',
      periodo: '21 de Março - 19 de Abril',
      caracteristicas: ['Pioneiro', 'Corajoso', 'Impulsivo', 'Líder natural', 'Energético'],
      correspondencias: {
        cristais: ['Rubi', 'Hematita', 'Jaspe Vermelho', 'Granada', 'Diamante'],
        ervas: ['Pimenta', 'Gengibre', 'Alho', 'Urtiga', 'Cardamomo'],
        cores: ['Vermelho', 'Laranja', 'Escarlate'],
        incensos: ['Dragão', 'Canela', 'Pimenta'],
        metais: ['Ferro', 'Aço']
      },
      magia: {
        rituais: ['Coragem', 'Liderança', 'Novos começos', 'Proteção guerreira'],
        timing: 'Terça-feira, hora de Marte, lua crescente',
        invocacao: 'Ó Marte guerreiro, desperta em mim a coragem do carneiro. Que tua força ardente me guie em novos caminhos.',
        mantra: 'RAM - Eu sou força, eu sou coragem, eu sou o pioneiro do meu destino.'
      },
      anatomia: ['Cabeça', 'Rosto', 'Cérebro', 'Olhos'],
      tarot: 'O Imperador'
    },
    {
      id: 'touro',
      nome: 'Touro',
      simbolo: '♉',
      elemento: 'Terra',
      modalidade: 'Fixo',
      planeta: 'Vênus',
      periodo: '20 de Abril - 20 de Maio',
      caracteristicas: ['Estável', 'Sensual', 'Determinado', 'Prático', 'Paciente'],
      correspondencias: {
        cristais: ['Esmeralda', 'Quartzo Rosa', 'Jade', 'Malaquita', 'Turmalina Verde'],
        ervas: ['Rosa', 'Violeta', 'Tomilho', 'Sálvia', 'Maçã'],
        cores: ['Verde', 'Rosa', 'Marrom Terra'],
        incensos: ['Rosa', 'Sândalo', 'Patchouli'],
        metais: ['Cobre', 'Bronze']
      },
      magia: {
        rituais: ['Prosperidade', 'Amor', 'Estabilidade', 'Fertilidade'],
        timing: 'Sexta-feira, hora de Vênus, lua cheia',
        invocacao: 'Ó Vênus bela, concede-me a força do touro. Que tua beleza e abundância floresçam em minha vida.',
        mantra: 'VAM - Eu sou estabilidade, eu sou abundância, eu sou a terra fértil.'
      },
      anatomia: ['Pescoço', 'Garganta', 'Cordas vocais', 'Tireóide'],
      tarot: 'O Hierofante'
    },
    {
      id: 'gemeos',
      nome: 'Gêmeos',
      simbolo: '♊',
      elemento: 'Ar',
      modalidade: 'Mutável',
      planeta: 'Mercúrio',
      periodo: '21 de Maio - 20 de Junho',
      caracteristicas: ['Comunicativo', 'Versátil', 'Intelectual', 'Curioso', 'Adaptável'],
      correspondencias: {
        cristais: ['Ágata', 'Citrino', 'Topázio', 'Fluorita', 'Sodalita'],
        ervas: ['Lavanda', 'Hortelã', 'Manjericão', 'Erva-doce', 'Verbena'],
        cores: ['Amarelo', 'Azul Claro', 'Prata'],
        incensos: ['Lavanda', 'Eucalipto', 'Hortelã'],
        metais: ['Mercúrio', 'Prata']
      },
      magia: {
        rituais: ['Comunicação', 'Estudos', 'Viagens', 'Versatilidade'],
        timing: 'Quarta-feira, hora de Mercúrio, lua crescente',
        invocacao: 'Ó Mercúrio veloz, desperta em mim a agilidade dos gêmeos. Que tua sabedoria ilumine minha mente.',
        mantra: 'HAM - Eu sou comunicação, eu sou conhecimento, eu sou a ponte entre mundos.'
      },
      anatomia: ['Pulmões', 'Braços', 'Mãos', 'Sistema nervoso'],
      tarot: 'Os Amantes'
    },
    {
      id: 'cancer',
      nome: 'Câncer',
      simbolo: '♋',
      elemento: 'Água',
      modalidade: 'Cardeal',
      planeta: 'Lua',
      periodo: '21 de Junho - 22 de Julho',
      caracteristicas: ['Intuitivo', 'Protetor', 'Emocional', 'Maternal', 'Sensível'],
      correspondencias: {
        cristais: ['Pedra da Lua', 'Pérola', 'Selenita', 'Quartzo Rosa', 'Amazonita'],
        ervas: ['Jasmim', 'Lírio', 'Camomila', 'Melissa', 'Artemísia'],
        cores: ['Prateado', 'Branco', 'Azul Claro'],
        incensos: ['Jasmim', 'Lótus', 'Mirra'],
        metais: ['Prata', 'Platina']
      },
      magia: {
        rituais: ['Proteção familiar', 'Intuição', 'Cura emocional', 'Magia lunar'],
        timing: 'Segunda-feira, hora da Lua, lua cheia',
        invocacao: 'Ó Lua prateada, desperta em mim a proteção do caranguejo. Que tua luz ilumine meu lar.',
        mantra: 'LAM - Eu sou proteção, eu sou intuição, eu sou o lar sagrado.'
      },
      anatomia: ['Estômago', 'Seios', 'Sistema digestivo'],
      tarot: 'A Carruagem'
    },
    {
      id: 'leao',
      nome: 'Leão',
      simbolo: '♌',
      elemento: 'Fogo',
      modalidade: 'Fixo',
      planeta: 'Sol',
      periodo: '23 de Julho - 22 de Agosto',
      caracteristicas: ['Majestoso', 'Criativo', 'Generoso', 'Orgulhoso', 'Dramático'],
      correspondencias: {
        cristais: ['Citrino', 'Topázio Dourado', 'Âmbar', 'Olho de Tigre', 'Pirita'],
        ervas: ['Girassol', 'Calêndula', 'Louro', 'Canela', 'Açafrão'],
        cores: ['Dourado', 'Amarelo', 'Laranja'],
        incensos: ['Olíbano', 'Copal', 'Sândalo'],
        metais: ['Ouro', 'Bronze']
      },
      magia: {
        rituais: ['Liderança', 'Criatividade', 'Sucesso', 'Autoestima'],
        timing: 'Domingo, hora do Sol, meio-dia',
        invocacao: 'Ó Sol radiante, desperta em mim a majestade do leão. Que tua luz dourada ilumine meu reino.',
        mantra: 'OM - Eu sou poder, eu sou criatividade, eu sou o rei do meu destino.'
      },
      anatomia: ['Coração', 'Coluna vertebral', 'Costas'],
      tarot: 'A Força'
    },
    {
      id: 'virgem',
      nome: 'Virgem',
      simbolo: '♍',
      elemento: 'Terra',
      modalidade: 'Mutável',
      planeta: 'Mercúrio',
      periodo: '23 de Agosto - 22 de Setembro',
      caracteristicas: ['Analítico', 'Perfeccionista', 'Prático', 'Modesto', 'Eficiente'],
      correspondencias: {
        cristais: ['Safira', 'Amazonita', 'Sodalita', 'Cornalina', 'Jaspe'],
        ervas: ['Lavanda', 'Valeriana', 'Erva-doce', 'Melissa', 'Dill'],
        cores: ['Azul Marinho', 'Marrom', 'Verde Escuro'],
        incensos: ['Sândalo', 'Cedro', 'Patchouli'],
        metais: ['Mercúrio', 'Níquel']
      },
      magia: {
        rituais: ['Purificação', 'Cura', 'Organização', 'Análise'],
        timing: 'Quarta-feira, hora de Mercúrio, lua minguante',
        invocacao: 'Ó Mercúrio sábio, desperta em mim a precisão da virgem. Que tua sabedoria purifique meu ser.',
        mantra: 'SO HUM - Eu sou pureza, eu sou perfeição, eu sou a ordem divina.'
      },
      anatomia: ['Intestinos', 'Sistema digestivo', 'Abdômen'],
      tarot: 'O Eremita'
    }
  ];

  const elementos = ['todos', 'Fogo', 'Terra', 'Ar', 'Água'];

  const filteredSigns = signosZodiacais.filter(signo => {
    const matchesSearch = signo.nome.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesElement = selectedElement === 'todos' || signo.elemento === selectedElement;
    return matchesSearch && matchesElement;
  });

  const getElementIcon = (elemento: string) => {
    switch (elemento) {
      case 'Fogo': return <Flame className="w-5 h-5 text-red-400" />;
      case 'Terra': return <Mountain className="w-5 h-5 text-green-400" />;
      case 'Ar': return <Wind className="w-5 h-5 text-gray-400" />;
      case 'Água': return <Droplets className="w-5 h-5 text-blue-400" />;
      default: return <Star className="w-5 h-5" />;
    }
  };

  const getElementColor = (elemento: string) => {
    switch (elemento) {
      case 'Fogo': return 'from-red-600/20 to-orange-600/20 border-red-500/30';
      case 'Terra': return 'from-green-600/20 to-yellow-600/20 border-green-500/30';
      case 'Ar': return 'from-gray-600/20 to-blue-600/20 border-gray-500/30';
      case 'Água': return 'from-blue-600/20 to-purple-600/20 border-blue-500/30';
      default: return 'from-purple-600/20 to-pink-600/20 border-purple-500/30';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Cabeçalho */}
      <div className="aurora-card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="aurora-title text-3xl flex items-center">
            <Star className="w-8 h-8 mr-3" />
            Magia Zodiacal
          </h1>
          <div className="text-purple-300 text-sm">
            {filteredSigns.length} signos disponíveis
          </div>
        </div>

        <p className="aurora-text-muted mb-6">
          Explore as correspondências mágicas, rituais e energias de cada signo zodiacal. 
          Descubra como trabalhar com as forças astrológicas em sua prática espiritual.
        </p>

        {/* Filtros */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-purple-400" />
              <input
                type="text"
                placeholder="Buscar signos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                         text-purple-200 placeholder-purple-400 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
          
          <select
            value={selectedElement}
            onChange={(e) => setSelectedElement(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            {elementos.map(elemento => (
              <option key={elemento} value={elemento} className="bg-purple-900">
                {elemento === 'todos' ? 'Todos os Elementos' : elemento}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid de Signos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSigns.map((signo) => (
          <motion.div
            key={signo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: signosZodiacais.indexOf(signo) * 0.1 }}
            className={`bg-gradient-to-br ${getElementColor(signo.elemento)} backdrop-blur-sm border rounded-xl p-6 cursor-pointer hover:scale-105 transition-all duration-300`}
            onClick={() => setSelectedSign(signo)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-4xl">{signo.simbolo}</span>
                <div>
                  <h3 className="aurora-title text-xl">{signo.nome}</h3>
                  <p className="text-purple-300 text-sm">{signo.periodo}</p>
                </div>
              </div>
              {getElementIcon(signo.elemento)}
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-purple-400">Elemento:</span>
                <span className="text-purple-200">{signo.elemento}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-purple-400">Modalidade:</span>
                <span className="text-purple-200">{signo.modalidade}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-purple-400">Planeta:</span>
                <span className="text-purple-200">{signo.planeta}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-1 mb-4">
              {signo.caracteristicas.slice(0, 3).map((caracteristica, index) => (
                <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                  {caracteristica}
                </span>
              ))}
            </div>
            
            <button className="aurora-btn-secondary w-full text-sm">
              Explorar Magia
            </button>
          </motion.div>
        ))}
      </div>

      {/* Modal do Signo Selecionado */}
      <AnimatePresence>
        {selectedSign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedSign(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="aurora-card max-w-4xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <span className="text-6xl">{selectedSign.simbolo}</span>
                  <div>
                    <h2 className="aurora-title text-3xl">{selectedSign.nome}</h2>
                    <p className="text-purple-300">{selectedSign.periodo}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-sm bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {selectedSign.elemento}
                      </span>
                      <span className="text-sm bg-purple-700/30 px-2 py-1 rounded text-purple-300">
                        {selectedSign.modalidade}
                      </span>
                      <span className="text-sm bg-purple-800/30 px-2 py-1 rounded text-purple-400">
                        {selectedSign.planeta}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedSign(null)}
                  className="text-purple-400 hover:text-purple-200"
                >
                  ✕
                </button>
              </div>

              {/* Características */}
              <div className="mb-6">
                <h3 className="aurora-title text-lg mb-3">Características</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedSign.caracteristicas.map((caracteristica, index) => (
                    <span key={index} className="bg-purple-600/30 px-3 py-1 rounded text-purple-200">
                      {caracteristica}
                    </span>
                  ))}
                </div>
              </div>

              {/* Correspondências Mágicas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">Cristais</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSign.correspondencias.cristais.map((cristal, index) => (
                      <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {cristal}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">Ervas</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSign.correspondencias.ervas.map((erva, index) => (
                      <span key={index} className="text-xs bg-green-600/30 px-2 py-1 rounded text-green-200">
                        {erva}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">Cores</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSign.correspondencias.cores.map((cor, index) => (
                      <span key={index} className="text-xs bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                        {cor}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">Incensos</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSign.correspondencias.incensos.map((incenso, index) => (
                      <span key={index} className="text-xs bg-orange-600/30 px-2 py-1 rounded text-orange-200">
                        {incenso}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Magia e Rituais */}
              <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-4 mb-6">
                <h3 className="text-blue-300 font-medium mb-4 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Magia e Rituais
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-blue-200 font-medium mb-2">Rituais Recomendados</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedSign.magia.rituais.map((ritual, index) => (
                        <span key={index} className="text-xs bg-blue-600/30 px-2 py-1 rounded text-blue-200">
                          {ritual}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-blue-200 font-medium mb-2">Timing Ideal</h4>
                    <p className="text-blue-100 text-sm">{selectedSign.magia.timing}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-blue-200 font-medium mb-2">Invocação</h4>
                    <p className="text-blue-100 text-sm italic">"{selectedSign.magia.invocacao}"</p>
                  </div>
                  
                  <div>
                    <h4 className="text-blue-200 font-medium mb-2">Mantra</h4>
                    <p className="text-blue-100 text-sm font-medium">"{selectedSign.magia.mantra}"</p>
                  </div>
                </div>
              </div>

              {/* Informações Adicionais */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-2">Anatomia Regida</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSign.anatomia.map((parte, index) => (
                      <span key={index} className="text-xs bg-red-600/30 px-2 py-1 rounded text-red-200">
                        {parte}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-2">Arcano do Tarot</h4>
                  <p className="text-purple-200">{selectedSign.tarot}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ZodiacalEstavel;
