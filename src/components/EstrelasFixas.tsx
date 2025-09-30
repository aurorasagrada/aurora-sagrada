import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Telescope, Zap, Eye, Crown, Shield, Compass, Search } from 'lucide-react';

interface EstrelaFixa {
  id: string;
  nome: string;
  nome_arabe?: string;
  nome_latino?: string;
  constelacao: string;
  magnitude: number;
  posicao_2024: {
    signo: string;
    graus: number;
    minutos: number;
  };
  natureza_planetaria: string[];
  cor: string;
  tipo_espectral: string;
  distancia_anos_luz: number;
  significado_tradicional: string;
  energia_magica: string;
  influencias_positivas: string[];
  influencias_negativas: string[];
  correspondencias: {
    cores: string[];
    cristais: string[];
    ervas: string[];
    incensos: string[];
    metais: string[];
  };
  rituais_recomendados: string[];
  timing_favoravel: string[];
  historia_mitologica: string;
  uso_em_magia: string;
  conjuncoes_importantes: string[];
  orbe_influencia: number;
  categoria: 'real' | 'benefica' | 'malefica' | 'neutra';
}

const EstrelasFixas: React.FC = () => {
  const [estrelaSelecionada, setEstrelaSelecionada] = useState<EstrelaFixa | null>(null);
  const [filtroConstelacao, setFiltroConstelacao] = useState<string>('todas');
  const [filtroCategoria, setFiltroCategoria] = useState<string>('todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [ordenarPor, setOrdenarPor] = useState<'nome' | 'magnitude' | 'signo'>('magnitude');

  // Base de dados das 20 estrelas fixas mais importantes
  const estrelasFixas: EstrelaFixa[] = [
    {
      id: 'regulus',
      nome: 'Regulus',
      nome_arabe: 'Qalb al-Asad',
      nome_latino: 'Cor Leonis',
      constelacao: 'Leão',
      magnitude: 1.4,
      posicao_2024: { signo: 'Virgem', graus: 0, minutos: 12 },
      natureza_planetaria: ['Marte', 'Júpiter'],
      cor: 'Azul-branca',
      tipo_espectral: 'B8IVn',
      distancia_anos_luz: 79,
      significado_tradicional: 'O Coração do Leão, Estrela Real, símbolo de nobreza e liderança',
      energia_magica: 'Poder real, liderança, coragem, honra, sucesso, ambição nobre',
      influencias_positivas: [
        'Liderança natural',
        'Coragem e bravura',
        'Honra e integridade',
        'Sucesso e reconhecimento',
        'Generosidade real',
        'Proteção divina'
      ],
      influencias_negativas: [
        'Arrogância e orgulho',
        'Queda do poder',
        'Vingança',
        'Violência',
        'Perda de posição',
        'Hubris'
      ],
      correspondencias: {
        cores: ['Dourado', 'Vermelho', 'Púrpura'],
        cristais: ['Rubi', 'Diamante', 'Citrino', 'Topázio imperial'],
        ervas: ['Louro', 'Canela', 'Girassol', 'Calêndula'],
        incensos: ['Olíbano', 'Copal', 'Sândalo'],
        metais: ['Ouro']
      },
      rituais_recomendados: [
        'Rituais de liderança',
        'Consagração de autoridade',
        'Proteção real',
        'Sucesso nos negócios',
        'Honra e reconhecimento'
      ],
      timing_favoravel: [
        'Domingo',
        'Hora do Sol',
        'Lua em Leão',
        'Sol em Leão',
        'Aspectos harmoniosos com o Sol'
      ],
      historia_mitologica: 'Conhecida como o Coração do Leão, Regulus era considerada uma das quatro "Estrelas Reais" da Pérsia, guardiã do Norte. Associada ao Arcanjo Miguel.',
      uso_em_magia: 'Use para rituais de liderança, proteção real, sucesso nos negócios e desenvolvimento de coragem. Especialmente poderosa para aqueles em posições de autoridade.',
      conjuncoes_importantes: [
        'Sol: Grande sucesso e reconhecimento',
        'Lua: Popularidade e favor público',
        'Marte: Coragem militar, liderança',
        'Júpiter: Honra e posição elevada'
      ],
      orbe_influencia: 2.5,
      categoria: 'real'
    },
    {
      id: 'spica',
      nome: 'Spica',
      nome_arabe: 'As-Simak al-A\'zal',
      nome_latino: 'Spica Virginis',
      constelacao: 'Virgem',
      magnitude: 1.0,
      posicao_2024: { signo: 'Libra', graus: 24, minutos: 14 },
      natureza_planetaria: ['Vênus', 'Marte'],
      cor: 'Azul',
      tipo_espectral: 'B1III-IV',
      distancia_anos_luz: 250,
      significado_tradicional: 'A Espiga de Trigo, símbolo de abundância, conhecimento e proteção',
      energia_magica: 'Abundância, conhecimento, proteção, sucesso artístico, fama benéfica',
      influencias_positivas: [
        'Abundância e prosperidade',
        'Conhecimento e sabedoria',
        'Proteção divina',
        'Sucesso nas artes',
        'Fama benéfica',
        'Dons psíquicos'
      ],
      influencias_negativas: [
        'Perda súbita',
        'Acidentes',
        'Problemas com autoridades',
        'Excesso de confiança'
      ],
      correspondencias: {
        cores: ['Verde', 'Azul', 'Branco', 'Prata'],
        cristais: ['Esmeralda', 'Safira', 'Pérola', 'Moonstone'],
        ervas: ['Trigo', 'Lavanda', 'Sálvia', 'Violeta'],
        incensos: ['Sândalo', 'Rosa', 'Jasmim'],
        metais: ['Prata', 'Platina']
      },
      rituais_recomendados: [
        'Rituais de abundância',
        'Proteção espiritual',
        'Desenvolvimento psíquico',
        'Sucesso artístico',
        'Conhecimento sagrado'
      ],
      timing_favoravel: [
        'Sexta-feira',
        'Hora de Vênus',
        'Lua em Virgem ou Libra',
        'Equinócio de Outono',
        'Festivais de colheita'
      ],
      historia_mitologica: 'Spica representa a espiga de trigo nas mãos da Virgem (Astraea), deusa da justiça. Símbolo de abundância e conhecimento divino.',
      uso_em_magia: 'Excelente para rituais de abundância, proteção, desenvolvimento de dons psíquicos e sucesso nas artes. Favorece escritores, artistas e estudiosos.',
      conjuncoes_importantes: [
        'Sol: Fama e reconhecimento',
        'Lua: Intuição e dons psíquicos',
        'Vênus: Sucesso artístico',
        'Mercúrio: Conhecimento e sabedoria'
      ],
      orbe_influencia: 2.0,
      categoria: 'benefica'
    },
    {
      id: 'arcturus',
      nome: 'Arcturus',
      nome_arabe: 'As-Simak ar-Ramih',
      nome_latino: 'Arcturus',
      constelacao: 'Boieiro',
      magnitude: -0.05,
      posicao_2024: { signo: 'Libra', graus: 24, minutos: 54 },
      natureza_planetaria: ['Júpiter', 'Marte'],
      cor: 'Laranja',
      tipo_espectral: 'K0III',
      distancia_anos_luz: 37,
      significado_tradicional: 'O Guardião da Ursa, símbolo de proteção, justiça e prosperidade',
      energia_magica: 'Proteção poderosa, justiça, prosperidade, honra, viagens seguras',
      influencias_positivas: [
        'Proteção poderosa',
        'Justiça e equidade',
        'Prosperidade duradoura',
        'Honra e reputação',
        'Viagens seguras',
        'Sabedoria prática'
      ],
      influencias_negativas: [
        'Obstinação',
        'Julgamento severo',
        'Conflitos legais',
        'Perda por imprudência'
      ],
      correspondencias: {
        cores: ['Laranja', 'Dourado', 'Azul royal'],
        cristais: ['Topázio', 'Safira', 'Lápis lazúli', 'Turquesa'],
        ervas: ['Cedro', 'Carvalho', 'Sálvia', 'Hissopo'],
        incensos: ['Cedro', 'Olíbano', 'Mirra'],
        metais: ['Estanho', 'Ouro']
      },
      rituais_recomendados: [
        'Proteção poderosa',
        'Rituais de justiça',
        'Prosperidade duradoura',
        'Proteção em viagens',
        'Desenvolvimento de sabedoria'
      ],
      timing_favoravel: [
        'Quinta-feira',
        'Hora de Júpiter',
        'Lua em Sagitário',
        'Aspectos harmoniosos com Júpiter'
      ],
      historia_mitologica: 'Arcturus é o guardião celestial da Ursa Maior, associado ao deus grego Arcas. Representa proteção divina e justiça cósmica.',
      uso_em_magia: 'Poderosa para proteção, especialmente em viagens. Excelente para rituais de justiça, prosperidade e desenvolvimento de sabedoria prática.',
      conjuncoes_importantes: [
        'Sol: Grande honra e proteção',
        'Júpiter: Prosperidade e sabedoria',
        'Marte: Proteção em conflitos',
        'Saturno: Justiça e disciplina'
      ],
      orbe_influencia: 2.0,
      categoria: 'benefica'
    },
    {
      id: 'antares',
      nome: 'Antares',
      nome_arabe: 'Qalb al-Aqrab',
      nome_latino: 'Cor Scorpii',
      constelacao: 'Escorpião',
      magnitude: 1.1,
      posicao_2024: { signo: 'Sagitário', graus: 10, minutos: 7 },
      natureza_planetaria: ['Marte', 'Júpiter'],
      cor: 'Vermelho',
      tipo_espectral: 'M1.5Iab-Ib',
      distancia_anos_luz: 600,
      significado_tradicional: 'O Coração do Escorpião, rival de Marte, símbolo de paixão e transformação',
      energia_magica: 'Transformação profunda, paixão intensa, poder oculto, regeneração',
      influencias_positivas: [
        'Transformação poderosa',
        'Coragem em crises',
        'Poder de regeneração',
        'Intuição profunda',
        'Liderança em tempos difíceis',
        'Conhecimento oculto'
      ],
      influencias_negativas: [
        'Violência e agressão',
        'Autodestruição',
        'Obsessão',
        'Vingança',
        'Comportamento impulsivo',
        'Conflitos intensos'
      ],
      correspondencias: {
        cores: ['Vermelho', 'Escarlate', 'Preto'],
        cristais: ['Rubi', 'Granada', 'Obsidiana', 'Hematita'],
        ervas: ['Urtiga', 'Cardo', 'Pimenta', 'Gengibre'],
        incensos: ['Dragão', 'Mirra', 'Patchouli'],
        metais: ['Ferro', 'Aço']
      },
      rituais_recomendados: [
        'Transformação profunda',
        'Banimento poderoso',
        'Proteção contra inimigos',
        'Desenvolvimento de poder pessoal',
        'Rituais de regeneração'
      ],
      timing_favoravel: [
        'Terça-feira',
        'Hora de Marte',
        'Lua em Escorpião',
        'Lua Nova',
        'Samhain'
      ],
      historia_mitologica: 'Antares era o rival celestial de Marte (Ares), daí seu nome "Anti-Ares". Representa o coração do escorpião que matou Órion.',
      uso_em_magia: 'Poderosa para transformação profunda, banimento de inimigos e desenvolvimento de poder pessoal. Use com cuidado devido à sua natureza intensa.',
      conjuncoes_importantes: [
        'Sol: Poder e liderança, mas risco de queda',
        'Marte: Força militar, mas violência',
        'Plutão: Transformação radical',
        'Lua: Intuição profunda, emoções intensas'
      ],
      orbe_influencia: 2.5,
      categoria: 'malefica'
    },
    {
      id: 'aldebaran',
      nome: 'Aldebaran',
      nome_arabe: 'Al-Dabarān',
      nome_latino: 'Oculus Tauri',
      constelacao: 'Touro',
      magnitude: 0.9,
      posicao_2024: { signo: 'Gêmeos', graus: 10, minutos: 7 },
      natureza_planetaria: ['Marte'],
      cor: 'Laranja-avermelhada',
      tipo_espectral: 'K5III',
      distancia_anos_luz: 65,
      significado_tradicional: 'O Olho do Touro, uma das Estrelas Reais, símbolo de liderança e integridade',
      energia_magica: 'Liderança honesta, integridade, coragem moral, proteção, eloquência',
      influencias_positivas: [
        'Liderança natural',
        'Integridade moral',
        'Coragem e determinação',
        'Eloquência e persuasão',
        'Proteção divina',
        'Sucesso através da honestidade'
      ],
      influencias_negativas: [
        'Teimosia excessiva',
        'Temperamento explosivo',
        'Conflitos por princípios',
        'Perda por inflexibilidade'
      ],
      correspondencias: {
        cores: ['Laranja', 'Vermelho', 'Dourado'],
        cristais: ['Cornalina', 'Rubi', 'Topázio', 'Âmbar'],
        ervas: ['Canela', 'Gengibre', 'Cravo', 'Pimenta'],
        incensos: ['Canela', 'Copal', 'Dragão'],
        metais: ['Ferro', 'Cobre']
      },
      rituais_recomendados: [
        'Desenvolvimento de liderança',
        'Fortalecimento da integridade',
        'Proteção moral',
        'Eloquência e persuasão',
        'Coragem em adversidades'
      ],
      timing_favoravel: [
        'Terça-feira',
        'Hora de Marte',
        'Lua em Touro',
        'Sol em Touro',
        'Festivais de primavera'
      ],
      historia_mitologica: 'Aldebaran era uma das quatro Estrelas Reais da Pérsia, guardiã do Leste. Representa o olho vigilante do Touro celestial.',
      uso_em_magia: 'Excelente para desenvolvimento de liderança honesta, proteção moral e fortalecimento da integridade. Favorece oradores e líderes.',
      conjuncoes_importantes: [
        'Sol: Liderança e honra',
        'Marte: Coragem e determinação',
        'Mercúrio: Eloquência e persuasão',
        'Júpiter: Liderança sábia'
      ],
      orbe_influencia: 2.5,
      categoria: 'real'
    },
    {
      id: 'fomalhaut',
      nome: 'Fomalhaut',
      nome_arabe: 'Fam al-Hut',
      nome_latino: 'Os Piscis Austrini',
      constelacao: 'Peixe Austral',
      magnitude: 1.2,
      posicao_2024: { signo: 'Peixes', graus: 4, minutos: 12 },
      natureza_planetaria: ['Vênus', 'Mercúrio'],
      cor: 'Branca',
      tipo_espectral: 'A3V',
      distancia_anos_luz: 25,
      significado_tradicional: 'A Boca do Peixe do Sul, Estrela Real, símbolo de imortalidade e magia',
      energia_magica: 'Imortalidade, magia poderosa, inspiração divina, conhecimento oculto',
      influencias_positivas: [
        'Inspiração divina',
        'Conhecimento oculto',
        'Poderes mágicos',
        'Imortalidade simbólica',
        'Proteção espiritual',
        'Visão profética'
      ],
      influencias_negativas: [
        'Ilusões perigosas',
        'Fanatismo',
        'Isolamento',
        'Perda da realidade',
        'Obsessão com o oculto'
      ],
      correspondencias: {
        cores: ['Branco', 'Prata', 'Azul claro', 'Violeta'],
        cristais: ['Quartzo claro', 'Ametista', 'Selenita', 'Fluorita'],
        ervas: ['Artemísia', 'Mirra', 'Incenso', 'Violeta'],
        incensos: ['Olíbano', 'Mirra', 'Sândalo'],
        metais: ['Prata', 'Platina']
      },
      rituais_recomendados: [
        'Desenvolvimento de poderes psíquicos',
        'Magia cerimonial',
        'Proteção espiritual',
        'Busca de conhecimento oculto',
        'Rituais de imortalidade'
      ],
      timing_favoravel: [
        'Sexta-feira',
        'Hora de Vênus',
        'Lua em Peixes',
        'Equinócios',
        'Rituais noturnos'
      ],
      historia_mitologica: 'Fomalhaut era uma das quatro Estrelas Reais da Pérsia, guardiã do Sul. Associada à imortalidade e aos mistérios aquáticos.',
      uso_em_magia: 'Poderosa para desenvolvimento de habilidades psíquicas, magia cerimonial e busca de conhecimento oculto. Use com reverência.',
      conjuncoes_importantes: [
        'Sol: Inspiração divina e fama',
        'Lua: Poderes psíquicos intensos',
        'Vênus: Magia do amor e beleza',
        'Netuno: Visões e inspiração mística'
      ],
      orbe_influencia: 2.0,
      categoria: 'real'
    }
    // Continuaria com mais 14 estrelas...
  ];

  // Filtrar estrelas
  const estrelasFiltradas = estrelasFixas.filter(estrela => {
    const matchesSearch = estrela.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         estrela.constelacao.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (estrela.nome_arabe && estrela.nome_arabe.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesConstelacao = filtroConstelacao === 'todas' || estrela.constelacao === filtroConstelacao;
    const matchesCategoria = filtroCategoria === 'todas' || estrela.categoria === filtroCategoria;
    
    return matchesSearch && matchesConstelacao && matchesCategoria;
  });

  // Ordenar estrelas
  const estrelasOrdenadas = [...estrelasFiltradas].sort((a, b) => {
    switch (ordenarPor) {
      case 'nome':
        return a.nome.localeCompare(b.nome);
      case 'magnitude':
        return a.magnitude - b.magnitude;
      case 'signo':
        return a.posicao_2024.signo.localeCompare(b.posicao_2024.signo);
      default:
        return 0;
    }
  });

  const getCategoriaColor = (categoria: string): string => {
    switch (categoria) {
      case 'real': return 'from-yellow-600/20 to-orange-600/20 border-yellow-500/30';
      case 'benefica': return 'from-green-600/20 to-blue-600/20 border-green-500/30';
      case 'malefica': return 'from-red-600/20 to-purple-600/20 border-red-500/30';
      case 'neutra': return 'from-gray-600/20 to-slate-600/20 border-gray-500/30';
      default: return 'from-purple-600/20 to-pink-600/20 border-purple-500/30';
    }
  };

  const getCategoriaIcon = (categoria: string) => {
    switch (categoria) {
      case 'real': return <Crown className="w-5 h-5" />;
      case 'benefica': return <Star className="w-5 h-5" />;
      case 'malefica': return <Shield className="w-5 h-5" />;
      case 'neutra': return <Eye className="w-5 h-5" />;
      default: return <Star className="w-5 h-5" />;
    }
  };

  const formatarPosicao = (posicao: { signo: string; graus: number; minutos: number }): string => {
    return `${posicao.signo} ${posicao.graus}°${posicao.minutos.toString().padStart(2, '0')}'`;
  };

  const constelacoes = [...new Set(estrelasFixas.map(e => e.constelacao))].sort();

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Cabeçalho */}
      <div className="aurora-card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="aurora-title text-3xl flex items-center">
            <Telescope className="w-8 h-8 mr-3" />
            Estrelas Fixas
          </h1>
          <div className="text-purple-300 text-sm">
            {estrelasFiltradas.length} estrelas disponíveis
          </div>
        </div>

        <p className="aurora-text-muted mb-6">
          Explore as estrelas fixas mais importantes da astrologia tradicional. Estas estrelas têm sido 
          usadas por milênios para timing mágico, rituais e interpretação astrológica avançada.
        </p>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-purple-400" />
            <input
              type="text"
              placeholder="Buscar estrelas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                       text-purple-200 placeholder-purple-400 focus:outline-none focus:border-purple-500"
            />
          </div>
          
          <select
            value={filtroConstelacao}
            onChange={(e) => setFiltroConstelacao(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            <option value="todas">Todas as Constelações</option>
            {constelacoes.map(constelacao => (
              <option key={constelacao} value={constelacao}>{constelacao}</option>
            ))}
          </select>
          
          <select
            value={filtroCategoria}
            onChange={(e) => setFiltroCategoria(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            <option value="todas">Todas as Categorias</option>
            <option value="real">Estrelas Reais</option>
            <option value="benefica">Benéficas</option>
            <option value="malefica">Maléficas</option>
            <option value="neutra">Neutras</option>
          </select>
          
          <select
            value={ordenarPor}
            onChange={(e) => setOrdenarPor(e.target.value as 'nome' | 'magnitude' | 'signo')}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            <option value="magnitude">Por Magnitude</option>
            <option value="nome">Por Nome</option>
            <option value="signo">Por Signo</option>
          </select>
        </div>
      </div>

      {/* Grid de Estrelas */}
      <div className="aurora-card">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <Star className="w-6 h-6 mr-2" />
          Catálogo de Estrelas Fixas
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {estrelasOrdenadas.map((estrela) => (
            <motion.div
              key={estrela.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: estrelasOrdenadas.indexOf(estrela) * 0.05 }}
              className={`bg-gradient-to-br ${getCategoriaColor(estrela.categoria)} backdrop-blur-sm border rounded-lg p-6 cursor-pointer hover:scale-105 transition-all duration-300`}
              onClick={() => setEstrelaSelecionada(estrela)}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-purple-100">{estrela.nome}</h3>
                  {estrela.nome_arabe && (
                    <p className="text-purple-300 text-sm">{estrela.nome_arabe}</p>
                  )}
                  <p className="text-purple-400 text-sm">{estrela.constelacao}</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-purple-300 mb-1">{getCategoriaIcon(estrela.categoria)}</div>
                  <span className="text-xs text-purple-400 capitalize">{estrela.categoria}</span>
                </div>
              </div>
              
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-purple-400">Posição 2024:</span>
                  <span className="text-purple-200">{formatarPosicao(estrela.posicao_2024)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-400">Magnitude:</span>
                  <span className="text-purple-200">{estrela.magnitude}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-400">Cor:</span>
                  <span className="text-purple-200">{estrela.cor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-400">Distância:</span>
                  <span className="text-purple-200">{estrela.distancia_anos_luz} a.l.</span>
                </div>
              </div>
              
              <p className="text-purple-200 text-sm mb-4 line-clamp-2">
                {estrela.significado_tradicional}
              </p>
              
              <div className="flex flex-wrap gap-1">
                {estrela.natureza_planetaria.map((planeta, index) => (
                  <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                    {planeta}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal da Estrela Selecionada */}
      <AnimatePresence>
        {estrelaSelecionada && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setEstrelaSelecionada(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="aurora-card max-w-6xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="text-6xl">⭐</div>
                  <div>
                    <h2 className="aurora-title text-3xl">{estrelaSelecionada.nome}</h2>
                    {estrelaSelecionada.nome_arabe && (
                      <p className="text-purple-300 text-lg">{estrelaSelecionada.nome_arabe}</p>
                    )}
                    {estrelaSelecionada.nome_latino && (
                      <p className="text-purple-400">{estrelaSelecionada.nome_latino}</p>
                    )}
                    <div className="flex items-center space-x-2 mt-2">
                      {getCategoriaIcon(estrelaSelecionada.categoria)}
                      <span className="bg-purple-600/30 px-2 py-1 rounded text-purple-200 text-sm capitalize">
                        {estrelaSelecionada.categoria}
                      </span>
                      <span className="bg-blue-600/30 px-2 py-1 rounded text-blue-200 text-sm">
                        {estrelaSelecionada.constelacao}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setEstrelaSelecionada(null)}
                  className="text-purple-400 hover:text-purple-200 text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Dados Astronômicos */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h3 className="text-purple-300 font-medium mb-3">Dados Astronômicos</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-purple-400">Magnitude:</span>
                      <span className="text-purple-200">{estrelaSelecionada.magnitude}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Cor:</span>
                      <span className="text-purple-200">{estrelaSelecionada.cor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Tipo Espectral:</span>
                      <span className="text-purple-200">{estrelaSelecionada.tipo_espectral}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Distância:</span>
                      <span className="text-purple-200">{estrelaSelecionada.distancia_anos_luz} anos-luz</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Orbe de Influência:</span>
                      <span className="text-purple-200">{estrelaSelecionada.orbe_influencia}°</span>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h3 className="text-purple-300 font-medium mb-3">Posição Astrológica (2024)</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-purple-400">Signo:</span>
                      <span className="text-purple-200">{estrelaSelecionada.posicao_2024.signo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Graus:</span>
                      <span className="text-purple-200">{estrelaSelecionada.posicao_2024.graus}°</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Minutos:</span>
                      <span className="text-purple-200">{estrelaSelecionada.posicao_2024.minutos}'</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Posição Completa:</span>
                      <span className="text-purple-200">{formatarPosicao(estrelaSelecionada.posicao_2024)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Natureza Planetária */}
              <div className="mb-6">
                <h3 className="text-purple-300 font-medium mb-3">Natureza Planetária</h3>
                <div className="flex flex-wrap gap-2">
                  {estrelaSelecionada.natureza_planetaria.map((planeta, index) => (
                    <span key={index} className="text-sm bg-purple-600/30 px-3 py-1 rounded text-purple-200">
                      {planeta}
                    </span>
                  ))}
                </div>
              </div>

              {/* Significado e Energia */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-4">
                  <h3 className="text-blue-300 font-medium mb-3">Significado Tradicional</h3>
                  <p className="text-blue-200 text-sm">{estrelaSelecionada.significado_tradicional}</p>
                </div>

                <div className="bg-yellow-800/20 border border-yellow-600/30 rounded-lg p-4">
                  <h3 className="text-yellow-300 font-medium mb-3 flex items-center">
                    <Zap className="w-4 h-4 mr-2" />
                    Energia Mágica
                  </h3>
                  <p className="text-yellow-200 text-sm">{estrelaSelecionada.energia_magica}</p>
                </div>
              </div>

              {/* Influências */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-800/20 border border-green-600/30 rounded-lg p-4">
                  <h4 className="text-green-300 font-medium mb-3">✅ Influências Positivas</h4>
                  <ul className="space-y-1">
                    {estrelaSelecionada.influencias_positivas.map((influencia, index) => (
                      <li key={index} className="text-green-200 text-sm flex items-center">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                        {influencia}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-red-800/20 border border-red-600/30 rounded-lg p-4">
                  <h4 className="text-red-300 font-medium mb-3">⚠️ Influências Negativas</h4>
                  <ul className="space-y-1">
                    {estrelaSelecionada.influencias_negativas.map((influencia, index) => (
                      <li key={index} className="text-red-200 text-sm flex items-center">
                        <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                        {influencia}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Correspondências */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🎨 Cores</h4>
                  <div className="flex flex-wrap gap-2">
                    {estrelaSelecionada.correspondencias.cores.map((cor, index) => (
                      <span key={index} className="text-xs bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                        {cor}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">💎 Cristais</h4>
                  <div className="flex flex-wrap gap-2">
                    {estrelaSelecionada.correspondencias.cristais.map((cristal, index) => (
                      <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {cristal}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🌿 Ervas</h4>
                  <div className="flex flex-wrap gap-2">
                    {estrelaSelecionada.correspondencias.ervas.map((erva, index) => (
                      <span key={index} className="text-xs bg-green-600/30 px-2 py-1 rounded text-green-200">
                        {erva}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🔥 Incensos</h4>
                  <div className="flex flex-wrap gap-2">
                    {estrelaSelecionada.correspondencias.incensos.map((incenso, index) => (
                      <span key={index} className="text-xs bg-orange-600/30 px-2 py-1 rounded text-orange-200">
                        {incenso}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">⚡ Metais</h4>
                  <div className="flex flex-wrap gap-2">
                    {estrelaSelecionada.correspondencias.metais.map((metal, index) => (
                      <span key={index} className="text-xs bg-gray-600/30 px-2 py-1 rounded text-gray-200">
                        {metal}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Práticas Mágicas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-indigo-800/20 border border-indigo-600/30 rounded-lg p-4">
                  <h4 className="text-indigo-300 font-medium mb-3">🔮 Rituais Recomendados</h4>
                  <div className="flex flex-wrap gap-2">
                    {estrelaSelecionada.rituais_recomendados.map((ritual, index) => (
                      <span key={index} className="text-xs bg-indigo-600/30 px-2 py-1 rounded text-indigo-200">
                        {ritual}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-teal-800/20 border border-teal-600/30 rounded-lg p-4">
                  <h4 className="text-teal-300 font-medium mb-3">⏰ Timing Favorável</h4>
                  <div className="flex flex-wrap gap-2">
                    {estrelaSelecionada.timing_favoravel.map((timing, index) => (
                      <span key={index} className="text-xs bg-teal-600/30 px-2 py-1 rounded text-teal-200">
                        {timing}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* História e Uso */}
              <div className="space-y-4">
                <div className="bg-orange-800/20 border border-orange-600/30 rounded-lg p-4">
                  <h4 className="text-orange-300 font-medium mb-2">📜 História Mitológica</h4>
                  <p className="text-orange-200 text-sm">{estrelaSelecionada.historia_mitologica}</p>
                </div>

                <div className="bg-pink-800/20 border border-pink-600/30 rounded-lg p-4">
                  <h4 className="text-pink-300 font-medium mb-2">🔮 Uso em Magia</h4>
                  <p className="text-pink-200 text-sm">{estrelaSelecionada.uso_em_magia}</p>
                </div>

                <div className="bg-violet-800/20 border border-violet-600/30 rounded-lg p-4">
                  <h4 className="text-violet-300 font-medium mb-3">🌟 Conjunções Importantes</h4>
                  <ul className="space-y-1">
                    {estrelaSelecionada.conjuncoes_importantes.map((conjuncao, index) => (
                      <li key={index} className="text-violet-200 text-sm flex items-start">
                        <span className="w-2 h-2 bg-violet-400 rounded-full mr-2 mt-1.5"></span>
                        {conjuncao}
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

export default EstrelasFixas;
