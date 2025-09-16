import React, { useState } from 'react';
import { Search, Music, Star, X } from 'lucide-react';

const hinosBasicos = [
  {
    id: 1,
    titulo: "Hécate",
    categoria: "Divindades Ctônicas",
    texto: "Ó Hécate, senhora das encruzilhadas, guardiã dos portais entre os mundos, tu que carregas as chaves dos mistérios mais profundos. Tua luz brilha na escuridão, guiando os perdidos e protegendo os viajantes noturnos.",
    correspondencias: {
      dia: "Sábado",
      hora: "Meia-noite",
      incenso: "Mirra",
      cor: "Negro"
    }
  },
  {
    id: 2,
    titulo: "Hélio (Sol)",
    categoria: "Corpos Celestes",
    texto: "Ó Hélio, senhor da luz dourada, condutor do carro solar, tu que trazes o dia e afastas as trevas. Tua chama eterna ilumina todos os cantos do mundo, trazendo vida, energia e clareza.",
    correspondencias: {
      dia: "Domingo",
      hora: "Meio-dia",
      incenso: "Olíbano",
      cor: "Dourado"
    }
  },
  {
    id: 3,
    titulo: "Selene (Lua)",
    categoria: "Corpos Celestes",
    texto: "Ó Selene, rainha da noite prateada, senhora dos ciclos e das marés, tu que governas os mistérios da feminilidade e da intuição. Tua luz suave nos conecta com os ritmos naturais da vida.",
    correspondencias: {
      dia: "Segunda-feira",
      hora: "Meia-noite",
      incenso: "Jasmim",
      cor: "Prateado"
    }
  },
  {
    id: 4,
    titulo: "Zeus",
    categoria: "Divindades Olímpicas",
    texto: "Ó Zeus, rei dos deuses, senhor do trovão e do raio, tu que governas os céus e a justiça. Tua autoridade suprema mantém a ordem cósmica e protege os justos.",
    correspondencias: {
      dia: "Quinta-feira",
      hora: "Meio-dia",
      incenso: "Cedro",
      cor: "Azul real"
    }
  },
  {
    id: 5,
    titulo: "Afrodite",
    categoria: "Divindades Olímpicas",
    texto: "Ó Afrodite, deusa do amor e da beleza, tu que desperta a paixão e a harmonia nos corações. Tua graça divina traz união, prazer e a celebração da vida em todas as suas formas.",
    correspondencias: {
      dia: "Sexta-feira",
      hora: "Aurora",
      incenso: "Rosa",
      cor: "Rosa"
    }
  }
];

const HinosBasico: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedHymn, setSelectedHymn] = useState<any>(null);

  const categories = ['Todas', 'Divindades Ctônicas', 'Corpos Celestes', 'Divindades Olímpicas'];

  const filteredHymns = hinosBasicos.filter(hymn => {
    const matchesSearch = hymn.titulo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || selectedCategory === 'Todas' || hymn.categoria === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
          HINOS ÓRFICOS
        </h1>
        <p className="text-purple-200 max-w-3xl mx-auto">
          Coleção sagrada dos hinos órficos com correspondências mágicas e contexto ritualístico.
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
          <div
            key={hymn.id}
            className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 cursor-pointer hover:border-purple-400/50 transition-all duration-300"
            onClick={() => setSelectedHymn(hymn)}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-purple-300 text-sm font-medium">#{hymn.id}</span>
              <Star className="w-4 h-4 text-yellow-400" />
            </div>
            
            <h3 className="text-xl font-bold text-purple-100 mb-2">{hymn.titulo}</h3>
            <p className="text-purple-300 text-sm mb-4">{hymn.categoria}</p>
            
            <div className="text-purple-300 text-sm">
              <p>📅 {hymn.correspondencias.dia}</p>
              <p>🕐 {hymn.correspondencias.hora}</p>
              <p>🔥 {hymn.correspondencias.incenso}</p>
              <p>🎨 {hymn.correspondencias.cor}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal do Hino */}
      {selectedHymn && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedHymn(null)}
        >
          <div
            className="bg-gradient-to-br from-purple-900/90 to-blue-900/90 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header do Modal */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-purple-100">{selectedHymn.titulo}</h2>
                <p className="text-purple-300">{selectedHymn.categoria}</p>
              </div>
              <button
                onClick={() => setSelectedHymn(null)}
                className="p-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 transition-colors"
              >
                <X className="w-5 h-5 text-purple-300" />
              </button>
            </div>

            {/* Texto do Hino */}
            <div className="bg-purple-800/40 rounded-lg p-6 mb-6">
              <p className="text-purple-100 leading-relaxed text-lg">
                {selectedHymn.texto}
              </p>
            </div>

            {/* Correspondências */}
            <div className="bg-purple-800/40 rounded-lg p-4">
              <h3 className="text-purple-200 font-medium mb-3 flex items-center gap-2">
                <Music className="w-4 h-4" />
                Correspondências Rituais
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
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
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Estatísticas */}
      <div className="text-center text-purple-300">
        <p>{filteredHymns.length} de {hinosBasicos.length} hinos encontrados</p>
        <p className="text-sm mt-2">Versão básica - Mais hinos serão adicionados em breve</p>
      </div>
    </div>
  );
};

export default HinosBasico;

