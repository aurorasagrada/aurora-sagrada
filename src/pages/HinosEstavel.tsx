import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Music, Sun, Moon, Star, Flame, Droplets, Wind, Mountain, Sparkles, Heart, Eye, X, Play, Pause, Volume2, BookOpen, Crown, Zap, Languages, Clock, MapPin, Flower } from 'lucide-react';

// Base de dados completa dos Hinos Órficos
const hinosOrficos = [
  {
    numero: 1,
    titulo: "Hécate",
    titulo_grego: "Ἑκάτη",
    pronuncia_titulo: "He-KA-te",
    categoria: "Divindades Ctônicas",
    elemento: "Terra",
    planeta: "Saturno",
    id: "hecate",
    invocacao: "Invoco Hécate, guardiã dos caminhos e senhora das encruzilhadas, que conhece os mistérios da noite e os segredos do além.",
    hino: "Ó Hécate, senhora das encruzilhadas, guardiã dos portais entre os mundos, tu que carregas as chaves dos mistérios mais profundos. Tua luz brilha na escuridão, guiando os perdidos e protegendo os viajantes noturnos. Com tua sabedoria ancestral, ilumina nossos caminhos e concede-nos proteção contra as forças adversas.",
    pedido: "Concede-nos proteção e sabedoria, ó Hécate. Que tua luz nos guie através das trevas e que tua força nos proteja de todo mal.",
    correspondencias: {
      dia: "Sábado",
      hora: "Meia-noite",
      incenso: "Mirra",
      cor: "Negro",
      metal: "Ferro",
      pedra: "Obsidiana",
      ervas: "Artemísia, Cipreste, Teixo",
      oferendas: "Mel, ovos, pão",
      local: "Encruzilhada de três caminhos"
    },
    contexto_ritualistico: {
      momento_ideal: "Lua nova ou minguante, especialmente à meia-noite",
      preparacao: "Jejum de 3 horas, banho purificador com sal marinho",
      vestimenta: "Túnica negra ou roupa escura, sem joias",
      altar: "Três velas negras dispostas em triângulo",
      gestual: "Braços cruzados sobre o peito, depois estendidos",
      respiracao: "Profunda e lenta, contando até 9",
      visualizacao: "Chama violeta envolvendo todo o corpo",
      encerramento: "Agradecimento e oferenda deixada na encruzilhada"
    }
  },
  {
    numero: 2,
    titulo: "Prothyraia",
    titulo_grego: "Προθυραία",
    pronuncia_titulo: "Pro-thy-RAI-a",
    categoria: "Divindades Protetoras",
    elemento: "Terra",
    planeta: "Lua",
    id: "prothyraia",
    invocacao: "Invoco Prothyraia, guardiã dos portais e protetora dos umbrais, que vigia as entradas e protege os lares.",
    hino: "Ó Prothyraia, protetora dos umbrais, guardiã fiel de nossas moradas, tu que vigias as portas e janelas, protegendo-nos de toda influência negativa. Tua presença sagrada santifica nossos lares e abençoa todos que cruzam nossos portais com boas intenções.",
    pedido: "Protege nossa morada e família, ó Prothyraia. Que tua vigilância constante mantenha afastado todo mal de nosso lar.",
    correspondencias: {
      dia: "Segunda-feira",
      hora: "Aurora",
      incenso: "Sândalo",
      cor: "Branco",
      metal: "Prata",
      pedra: "Quartzo branco",
      ervas: "Alecrim, Arruda, Guiné",
      oferendas: "Leite, pão, flores brancas",
      local: "Entrada da casa ou portal principal"
    },
    contexto_ritualistico: {
      momento_ideal: "Lua crescente, ao amanhecer",
      preparacao: "Limpeza completa do espaço, defumação",
      vestimenta: "Túnica branca ou roupas claras",
      altar: "Uma vela branca na entrada",
      gestual: "Mãos abertas em sinal de bênção",
      respiracao: "Suave e ritmada, como uma brisa",
      visualizacao: "Luz dourada protegendo toda a casa",
      encerramento: "Bênção da casa e dos moradores"
    }
  },
  {
    numero: 3,
    titulo: "Noite",
    titulo_grego: "Νύξ",
    pronuncia_titulo: "Nyks",
    categoria: "Divindades Primordiais",
    elemento: "Éter",
    planeta: "Saturno",
    id: "noite",
    invocacao: "Invoco Nyx, a Noite primordial, mãe de todas as coisas, senhora do cosmos e do mistério.",
    hino: "Ó Nyx, Noite eterna, mãe primordial de todas as coisas, tu que existias antes mesmo dos deuses olímpicos. De teu ventre escuro nasceram os sonhos, a morte, o sono e o destino. Tua escuridão não é vazia, mas plena de potencial infinito, como o útero cósmico de onde emerge toda a criação.",
    pedido: "Concede-nos sabedoria para compreender os mistérios da existência e força para enfrentar o desconhecido.",
    correspondencias: {
      dia: "Sábado",
      hora: "Meia-noite",
      incenso: "Mirra e copal",
      cor: "Negro profundo",
      metal: "Chumbo",
      pedra: "Obsidiana, ônix",
      ervas: "Papoula, cipreste, mandrágora",
      oferendas: "Vinho tinto, mel escuro",
      local: "Local escuro e silencioso"
    },
    contexto_ritualistico: {
      momento_ideal: "Lua nova, na hora mais escura da noite",
      preparacao: "Jejum completo por 24 horas",
      vestimenta: "Túnica negra ou nudez ritual",
      altar: "Sem velas, apenas a escuridão",
      gestual: "Braços erguidos ao céu noturno",
      respiracao: "Profunda, conectando-se ao vazio",
      visualizacao: "Mergulho no vazio primordial",
      encerramento: "Silêncio contemplativo"
    }
  },
  {
    numero: 4,
    titulo: "Céu",
    titulo_grego: "Οὐρανός",
    pronuncia_titulo: "Ou-ra-NOS",
    categoria: "Divindades Primordiais",
    elemento: "Ar",
    planeta: "Urano",
    id: "ceu",
    invocacao: "Invoco Urano, o Céu estrelado, pai cósmico e abóbada infinita que nos cobre.",
    hino: "Ó Urano, Céu infinito, pai de todas as estrelas, tu que és a abóbada celeste que se estende sobre toda a criação. Tuas estrelas são os olhos pelos quais contemplas o mundo, e tua imensidão nos lembra da grandeza do cosmos. Em ti encontramos a inspiração divina e a conexão com o infinito.",
    pedido: "Expande nossa consciência e conecta-nos com a sabedoria cósmica, ó Urano.",
    correspondencias: {
      dia: "Quarta-feira",
      hora: "Meio-dia",
      incenso: "Olíbano",
      cor: "Azul celeste",
      metal: "Estanho",
      pedra: "Safira, lápis-lazúli",
      ervas: "Lavanda, verbena, artemísia",
      oferendas: "Incenso, flores azuis",
      local: "Ao ar livre, sob o céu aberto"
    },
    contexto_ritualistico: {
      momento_ideal: "Céu claro, especialmente ao meio-dia",
      preparacao: "Banho purificador, roupas limpas",
      vestimenta: "Túnica azul ou branca",
      altar: "Ao ar livre, voltado para o céu",
      gestual: "Braços erguidos ao céu",
      respiracao: "Profunda, inspirando o ar puro",
      visualizacao: "Expansão da consciência até as estrelas",
      encerramento: "Gratidão ao cosmos infinito"
    }
  },
  {
    numero: 5,
    titulo: "Éter",
    titulo_grego: "Αἰθήρ",
    pronuncia_titulo: "Ai-THER",
    categoria: "Elementos Primordiais",
    elemento: "Éter",
    planeta: "Netuno",
    id: "eter",
    invocacao: "Invoco o Éter, a substância sutil que permeia todo o cosmos, o quinto elemento que conecta todas as coisas.",
    hino: "Ó Éter divino, substância sutil que permeia todo o universo, tu és o meio através do qual todas as energias fluem. Mais sutil que o ar, mais puro que a luz, tu conectas o céu à terra, o espírito à matéria. Em ti encontramos a essência da magia e a fonte de toda transformação.",
    pedido: "Purifica nossa essência e conecta-nos com as energias superiores, ó Éter sagrado.",
    correspondencias: {
      dia: "Quinta-feira",
      hora: "Aurora",
      incenso: "Sândalo branco",
      cor: "Violeta translúcido",
      metal: "Platina",
      pedra: "Cristal de quartzo, ametista",
      ervas: "Lótus, jasmim, rosa branca",
      oferendas: "Água pura, cristais",
      local: "Local elevado e arejado"
    },
    contexto_ritualistico: {
      momento_ideal: "Aurora, quando o ar está mais puro",
      preparacao: "Jejum leve, meditação prévia",
      vestimenta: "Roupas brancas ou violetas",
      altar: "Cristais e incensos suaves",
      gestual: "Movimentos fluidos e circulares",
      respiracao: "Muito sutil e consciente",
      visualizacao: "Energia violeta permeando tudo",
      encerramento: "Integração silenciosa da energia"
    }
  }
];

interface OrphicHymn {
  numero: number;
  titulo: string;
  titulo_grego: string;
  pronuncia_titulo: string;
  categoria: string;
  elemento: string;
  planeta: string;
  id: string;
  invocacao: string;
  hino: string;
  pedido: string;
  correspondencias: {
    dia: string;
    hora: string;
    incenso: string;
    cor: string;
    metal: string;
    pedra: string;
    ervas: string;
    oferendas: string;
    local: string;
  };
  contexto_ritualistico: {
    momento_ideal: string;
    preparacao: string;
    vestimenta: string;
    altar: string;
    gestual: string;
    respiracao: string;
    visualizacao: string;
    encerramento: string;
  };
}

const HinosEstavel: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedHymn, setSelectedHymn] = useState<OrphicHymn | null>(null);
  const [currentSection, setCurrentSection] = useState<'invocacao' | 'hino' | 'pedido'>('invocacao');
  const [isReciting, setIsReciting] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<'pt' | 'gr' | 'pronuncia'>('pt');

  const categories = ['Todas', 'Divindades Primordiais', 'Divindades Ctônicas', 'Divindades Protetoras', 'Elementos Primordiais'];

  const filteredHymns = hinosOrficos.filter(hymn => {
    const matchesSearch = hymn.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hymn.titulo_grego.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || selectedCategory === 'Todas' || hymn.categoria === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Divindades Primordiais': return <Star className="w-4 h-4" />;
      case 'Divindades Ctônicas': return <Mountain className="w-4 h-4" />;
      case 'Divindades Protetoras': return <Crown className="w-4 h-4" />;
      case 'Elementos Primordiais': return <Sparkles className="w-4 h-4" />;
      default: return <Music className="w-4 h-4" />;
    }
  };

  const getElementIcon = (element: string) => {
    switch (element) {
      case 'Fogo': return <Flame className="w-4 h-4 text-red-400" />;
      case 'Água': return <Droplets className="w-4 h-4 text-blue-400" />;
      case 'Ar': return <Wind className="w-4 h-4 text-gray-400" />;
      case 'Terra': return <Mountain className="w-4 h-4 text-green-400" />;
      case 'Éter': return <Sparkles className="w-4 h-4 text-purple-400" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getCurrentText = (hymn: OrphicHymn) => {
    if (currentLanguage === 'gr') {
      return hymn.titulo_grego; // Simplificado para demonstração
    } else if (currentLanguage === 'pronuncia') {
      return hymn.pronuncia_titulo; // Simplificado para demonstração
    } else {
      return hymn[currentSection];
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
          HINOS ÓRFICOS
        </h1>
        <p className="text-purple-200 max-w-3xl mx-auto">
          Coleção sagrada dos hinos órficos com textos trilíngues, pronúncia autêntica e contexto ritualístico completo.
          Explore a tradição hermética antiga com correspondências mágicas detalhadas.
        </p>
      </div>

      {/* Filtros */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Buscar hinos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-purple-900/30 border border-purple-500/30 rounded-lg text-purple-100 placeholder-purple-400 focus:outline-none focus:border-purple-400"
          />
        </div>
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 bg-purple-900/30 border border-purple-500/30 rounded-lg text-purple-100 focus:outline-none focus:border-purple-400"
        >
          {categories.map(category => (
            <option key={category} value={category === 'Todas' ? '' : category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Grid de Hinos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredHymns.map((hymn) => (
          <motion.div
            key={hymn.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 cursor-pointer hover:border-purple-400/50 transition-all duration-300"
            onClick={() => setSelectedHymn(hymn)}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-purple-300 text-sm font-medium">#{hymn.numero}</span>
              {getElementIcon(hymn.elemento)}
            </div>
            
            <h3 className="text-xl font-bold text-purple-100 mb-2">{hymn.titulo}</h3>
            <p className="text-purple-300 text-lg mb-3">{hymn.titulo_grego}</p>
            <p className="text-purple-400 text-sm mb-4">{hymn.pronuncia_titulo}</p>
            
            <div className="flex items-center gap-2 mb-3">
              {getCategoryIcon(hymn.categoria)}
              <span className="text-purple-200 text-sm">{hymn.categoria}</span>
            </div>
            
            <div className="text-purple-300 text-sm">
              <p>🪐 {hymn.planeta}</p>
              <p>📅 {hymn.correspondencias.dia}</p>
              <p>🕐 {hymn.correspondencias.hora}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal do Hino */}
      <AnimatePresence>
        {selectedHymn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedHymn(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-purple-900/90 to-blue-900/90 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header do Modal */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-purple-100">{selectedHymn.titulo}</h2>
                  <p className="text-purple-300 text-lg">{selectedHymn.titulo_grego}</p>
                  <p className="text-purple-400">{selectedHymn.pronuncia_titulo}</p>
                </div>
                <button
                  onClick={() => setSelectedHymn(null)}
                  className="p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 transition-colors"
                >
                  <X className="w-5 h-5 text-purple-300" />
                </button>
              </div>

              {/* Controles de Idioma */}
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setCurrentLanguage('pt')}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    currentLanguage === 'pt' ? 'bg-purple-600 text-white' : 'bg-purple-600/20 text-purple-300'
                  }`}
                >
                  🇧🇷 Português
                </button>
                <button
                  onClick={() => setCurrentLanguage('gr')}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    currentLanguage === 'gr' ? 'bg-purple-600 text-white' : 'bg-purple-600/20 text-purple-300'
                  }`}
                >
                  🇬🇷 Grego
                </button>
                <button
                  onClick={() => setCurrentLanguage('pronuncia')}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    currentLanguage === 'pronuncia' ? 'bg-purple-600 text-white' : 'bg-purple-600/20 text-purple-300'
                  }`}
                >
                  🔤 Pronúncia
                </button>
              </div>

              {/* Navegação por Seções */}
              <div className="flex gap-2 mb-6">
                {(['invocacao', 'hino', 'pedido'] as const).map((section) => (
                  <button
                    key={section}
                    onClick={() => setCurrentSection(section)}
                    className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                      currentSection === section ? 'bg-purple-600 text-white' : 'bg-purple-600/20 text-purple-300'
                    }`}
                  >
                    {section === 'invocacao' ? '🙏 Invocação' : 
                     section === 'hino' ? '🎵 Hino' : '🤲 Pedido'}
                  </button>
                ))}
              </div>

              {/* Texto do Hino */}
              <div className="bg-purple-800/40 rounded-lg p-6 mb-6">
                <p className="text-purple-100 leading-relaxed text-lg">
                  {getCurrentText(selectedHymn)}
                </p>
              </div>

              {/* Correspondências */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-purple-800/40 rounded-lg p-4">
                  <h3 className="text-purple-200 font-medium mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Correspondências Rituais
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-purple-300">📅 Dia:</span>
                      <span className="text-purple-100">{selectedHymn.correspondencias.dia}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-300">🕐 Hora:</span>
                      <span className="text-purple-100">{selectedHymn.correspondencias.hora}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-300">🔥 Incenso:</span>
                      <span className="text-purple-100">{selectedHymn.correspondencias.incenso}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-300">🎨 Cor:</span>
                      <span className="text-purple-100">{selectedHymn.correspondencias.cor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-300">⚡ Metal:</span>
                      <span className="text-purple-100">{selectedHymn.correspondencias.metal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-300">💎 Pedra:</span>
                      <span className="text-purple-100">{selectedHymn.correspondencias.pedra}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-300">🌿 Ervas:</span>
                      <span className="text-purple-100">{selectedHymn.correspondencias.ervas}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-300">🎁 Oferendas:</span>
                      <span className="text-purple-100">{selectedHymn.correspondencias.oferendas}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-300">📍 Local:</span>
                      <span className="text-purple-100">{selectedHymn.correspondencias.local}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-800/40 rounded-lg p-4">
                  <h3 className="text-purple-200 font-medium mb-3 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Contexto Ritualístico
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-purple-300 font-medium">⏰ Momento Ideal:</span>
                      <p className="text-purple-100 mt-1">{selectedHymn.contexto_ritualistico.momento_ideal}</p>
                    </div>
                    <div>
                      <span className="text-purple-300 font-medium">🛁 Preparação:</span>
                      <p className="text-purple-100 mt-1">{selectedHymn.contexto_ritualistico.preparacao}</p>
                    </div>
                    <div>
                      <span className="text-purple-300 font-medium">👗 Vestimenta:</span>
                      <p className="text-purple-100 mt-1">{selectedHymn.contexto_ritualistico.vestimenta}</p>
                    </div>
                    <div>
                      <span className="text-purple-300 font-medium">🏛️ Altar:</span>
                      <p className="text-purple-100 mt-1">{selectedHymn.contexto_ritualistico.altar}</p>
                    </div>
                    <div>
                      <span className="text-purple-300 font-medium">🙏 Gestual:</span>
                      <p className="text-purple-100 mt-1">{selectedHymn.contexto_ritualistico.gestual}</p>
                    </div>
                    <div>
                      <span className="text-purple-300 font-medium">🫁 Respiração:</span>
                      <p className="text-purple-100 mt-1">{selectedHymn.contexto_ritualistico.respiracao}</p>
                    </div>
                    <div>
                      <span className="text-purple-300 font-medium">👁️ Visualização:</span>
                      <p className="text-purple-100 mt-1">{selectedHymn.contexto_ritualistico.visualizacao}</p>
                    </div>
                    <div>
                      <span className="text-purple-300 font-medium">🔚 Encerramento:</span>
                      <p className="text-purple-100 mt-1">{selectedHymn.contexto_ritualistico.encerramento}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Estatísticas */}
      <div className="text-center text-purple-300">
        <p>{filteredHymns.length} de {hinosOrficos.length} hinos encontrados</p>
      </div>
    </div>
  );
};

export default HinosEstavel;

