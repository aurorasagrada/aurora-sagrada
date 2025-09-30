import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Shuffle, Eye, BookOpen, Star, Sun, Moon, Compass } from 'lucide-react';

interface Runa {
  id: string;
  nome: string;
  simbolo: string;
  nome_antigo: string;
  significado_literal: string;
  elemento: string;
  planeta?: string;
  signo?: string;
  numero: number;
  aett: 'freyr' | 'hagal' | 'tyr';
  significado_direto: string[];
  significado_invertido: string[];
  correspondencias: {
    cores: string[];
    cristais: string[];
    ervas: string[];
    arvores: string[];
    animais: string[];
  };
  interpretacao_astrologica: string;
  conselho: string;
  simbolismo: string;
  energia_magica: string;
  uso_ritual: string;
  mantra: string;
}

interface SpreadRuna {
  id: string;
  nome: string;
  descricao: string;
  posicoes: {
    numero: number;
    nome: string;
    significado: string;
  }[];
}

const RunasCompleto: React.FC = () => {
  const [runaSelecionada, setRunaSelecionada] = useState<Runa | null>(null);
  const [runaDoDia, setRunaDoDia] = useState<Runa | null>(null);
  const [spreadSelecionado, setSpreadSelecionado] = useState<string>('tres_runas');
  const [runasSpread, setRunasSpread] = useState<Runa[]>([]);
  const [filtroAett, setFiltroAett] = useState<string>('todos');
  const [searchTerm, setSearchTerm] = useState('');

  // Base de dados completa das 24 Runas do Futhark Antigo
  const runas: Runa[] = [
    {
      id: 'fehu',
      nome: 'Fehu',
      simbolo: 'ᚠ',
      nome_antigo: 'Fehu',
      significado_literal: 'Gado, Riqueza',
      elemento: 'Fogo',
      planeta: 'Vênus',
      signo: 'Áries',
      numero: 1,
      aett: 'freyr',
      significado_direto: ['Riqueza', 'Abundância', 'Sucesso material', 'Energia criativa', 'Novos começos'],
      significado_invertido: ['Perda financeira', 'Ganância', 'Pobreza', 'Fracasso', 'Desperdício'],
      correspondencias: {
        cores: ['Dourado', 'Verde', 'Vermelho'],
        cristais: ['Citrino', 'Pirita', 'Aventurina Verde'],
        ervas: ['Urtiga', 'Sabugueiro', 'Musgo'],
        arvores: ['Sabugueiro', 'Bétula'],
        animais: ['Touro', 'Javali', 'Falcão']
      },
      interpretacao_astrologica: 'Vênus em Áries traz energia criativa para manifestar abundância. Representa o impulso inicial para criar riqueza.',
      conselho: 'Use sua energia criativa para manifestar abundância. Seja generoso, mas prudente com recursos.',
      simbolismo: 'O gado representava riqueza móvel na sociedade nórdica. Simboliza prosperidade que pode ser compartilhada.',
      energia_magica: 'Atração de riqueza, sucesso nos negócios, manifestação de desejos materiais.',
      uso_ritual: 'Grave em velas verdes para rituais de prosperidade. Use em talismãs para atrair abundância.',
      mantra: 'FEHU - Eu atraio abundância, eu manifesto prosperidade, eu sou próspero.'
    },
    {
      id: 'uruz',
      nome: 'Uruz',
      simbolo: 'ᚢ',
      nome_antigo: 'Uruz',
      significado_literal: 'Auroque, Força Bruta',
      elemento: 'Terra',
      planeta: 'Marte',
      signo: 'Touro',
      numero: 2,
      aett: 'freyr',
      significado_direto: ['Força física', 'Vitalidade', 'Coragem', 'Determinação', 'Saúde'],
      significado_invertido: ['Fraqueza', 'Doença', 'Falta de energia', 'Covardia', 'Brutalidade'],
      correspondencias: {
        cores: ['Marrom', 'Verde escuro', 'Vermelho'],
        cristais: ['Hematita', 'Jaspe vermelho', 'Granada'],
        ervas: ['Bétula', 'Urtiga', 'Carvalho'],
        arvores: ['Bétula', 'Carvalho'],
        animais: ['Auroque', 'Touro', 'Urso']
      },
      interpretacao_astrologica: 'Marte em Touro combina força bruta com determinação persistente. Energia terrena poderosa.',
      conselho: 'Use sua força interior com sabedoria. Seja persistente, mas não teimoso.',
      simbolismo: 'O auroque era um bovino selvagem extinto, símbolo de força primitiva e vitalidade.',
      energia_magica: 'Fortalecimento físico, cura, proteção, aumento de vitalidade.',
      uso_ritual: 'Grave em pedras para rituais de força. Use em amuletos de proteção e saúde.',
      mantra: 'URUZ - Eu sou forte, eu sou vital, eu sou determinado.'
    },
    {
      id: 'thurisaz',
      nome: 'Thurisaz',
      simbolo: 'ᚦ',
      nome_antigo: 'Thurisaz',
      significado_literal: 'Gigante, Espinho',
      elemento: 'Fogo',
      planeta: 'Marte',
      signo: 'Áries',
      numero: 3,
      aett: 'freyr',
      significado_direto: ['Proteção', 'Defesa', 'Conflito', 'Força destrutiva', 'Transformação'],
      significado_invertido: ['Vulnerabilidade', 'Traição', 'Violência', 'Destruição', 'Caos'],
      correspondencias: {
        cores: ['Vermelho', 'Preto', 'Cinza'],
        cristais: ['Obsidiana', 'Turmalina preta', 'Hematita'],
        ervas: ['Espinheiro', 'Cardo', 'Urtiga'],
        arvores: ['Espinheiro', 'Carvalho'],
        animais: ['Lobo', 'Corvo', 'Serpente']
      },
      interpretacao_astrologica: 'Marte em Áries representa força defensiva e capacidade de enfrentar conflitos.',
      conselho: 'Proteja-se de energias negativas. Use sua força para defender, não atacar.',
      simbolismo: 'O martelo de Thor e os espinhos protetores. Força que protege através da intimidação.',
      energia_magica: 'Proteção, banimento, quebra de maldições, defesa psíquica.',
      uso_ritual: 'Grave em amuletos de proteção. Use em rituais de banimento e defesa.',
      mantra: 'THURISAZ - Eu me protejo, eu me defendo, eu sou invencível.'
    },
    {
      id: 'ansuz',
      nome: 'Ansuz',
      simbolo: 'ᚨ',
      nome_antigo: 'Ansuz',
      significado_literal: 'Deus, Odin',
      elemento: 'Ar',
      planeta: 'Mercúrio',
      signo: 'Gêmeos',
      numero: 4,
      aett: 'freyr',
      significado_direto: ['Comunicação', 'Sabedoria', 'Inspiração', 'Conhecimento', 'Magia'],
      significado_invertido: ['Má comunicação', 'Mentiras', 'Falta de inspiração', 'Ignorância'],
      correspondencias: {
        cores: ['Azul', 'Púrpura', 'Dourado'],
        cristais: ['Lápis lazúli', 'Sodalita', 'Ametista'],
        ervas: ['Freixo', 'Anis', 'Verbena'],
        arvores: ['Freixo', 'Carvalho'],
        animais: ['Corvo', 'Águia', 'Lobo']
      },
      interpretacao_astrologica: 'Mercúrio em Gêmeos traz comunicação divina e sabedoria ancestral.',
      conselho: 'Ouça a sabedoria interior. Comunique-se com clareza e verdade.',
      simbolismo: 'A lança de Odin e sua conexão com a sabedoria rúnica. Comunicação divina.',
      energia_magica: 'Comunicação, adivinhação, magia rúnica, inspiração poética.',
      uso_ritual: 'Grave em talismãs para comunicação. Use em rituais de sabedoria e magia.',
      mantra: 'ANSUZ - Eu recebo sabedoria, eu comunico verdade, eu sou inspirado.'
    },
    {
      id: 'raidho',
      nome: 'Raidho',
      simbolo: 'ᚱ',
      nome_antigo: 'Raidho',
      significado_literal: 'Viagem, Cavalgada',
      elemento: 'Ar',
      planeta: 'Mercúrio',
      signo: 'Sagitário',
      numero: 5,
      aett: 'freyr',
      significado_direto: ['Viagem', 'Movimento', 'Progresso', 'Jornada', 'Mudança'],
      significado_invertido: ['Atraso', 'Estagnação', 'Viagem cancelada', 'Falta de progresso'],
      correspondencias: {
        cores: ['Azul', 'Verde', 'Marrom'],
        cristais: ['Turquesa', 'Amazonita', 'Sodalita'],
        ervas: ['Artemísia', 'Comfrei', 'Carvalho'],
        arvores: ['Carvalho', 'Freixo'],
        animais: ['Cavalo', 'Corvo', 'Veado']
      },
      interpretacao_astrologica: 'Mercúrio em Sagitário combina comunicação com expansão e aventura.',
      conselho: 'Esteja aberto a mudanças e novas experiências. A jornada é tão importante quanto o destino.',
      simbolismo: 'A roda e o cavalo representam movimento controlado e progresso ordenado.',
      energia_magica: 'Proteção em viagens, mudanças positivas, progresso espiritual.',
      uso_ritual: 'Grave em amuletos de viagem. Use em rituais de mudança e progresso.',
      mantra: 'RAIDHO - Eu viajo com segurança, eu progrido com sabedoria, eu me movo com propósito.'
    },
    {
      id: 'kenaz',
      nome: 'Kenaz',
      simbolo: 'ᚲ',
      nome_antigo: 'Kenaz',
      significado_literal: 'Tocha, Conhecimento',
      elemento: 'Fogo',
      planeta: 'Vênus',
      signo: 'Virgem',
      numero: 6,
      aett: 'freyr',
      significado_direto: ['Conhecimento', 'Criatividade', 'Inspiração', 'Iluminação', 'Habilidade'],
      significado_invertido: ['Ignorância', 'Falta de criatividade', 'Escuridão', 'Perda de habilidade'],
      correspondencias: {
        cores: ['Laranja', 'Amarelo', 'Vermelho'],
        cristais: ['Citrino', 'Âmbar', 'Cornalina'],
        ervas: ['Pinheiro', 'Junípero', 'Cedro'],
        arvores: ['Pinheiro', 'Bétula'],
        animais: ['Raposa', 'Gato', 'Salamandra']
      },
      interpretacao_astrologica: 'Vênus em Virgem traz criatividade prática e habilidades artísticas refinadas.',
      conselho: 'Use seus talentos criativos. Compartilhe seu conhecimento com outros.',
      simbolismo: 'A tocha que ilumina a escuridão, representando conhecimento e criatividade.',
      energia_magica: 'Criatividade, aprendizado, habilidades artísticas, iluminação espiritual.',
      uso_ritual: 'Grave em velas para rituais de criatividade. Use em talismãs de aprendizado.',
      mantra: 'KENAZ - Eu sou criativo, eu sou iluminado, eu compartilho meu conhecimento.'
    },
    {
      id: 'gebo',
      nome: 'Gebo',
      simbolo: 'ᚷ',
      nome_antigo: 'Gebo',
      significado_literal: 'Presente, Dádiva',
      elemento: 'Ar',
      planeta: 'Vênus',
      signo: 'Libra',
      numero: 7,
      aett: 'freyr',
      significado_direto: ['Generosidade', 'Parceria', 'Equilíbrio', 'Troca', 'União'],
      significado_invertido: ['Egoísmo', 'Desequilíbrio', 'Dívidas', 'Relacionamentos ruins'],
      correspondencias: {
        cores: ['Rosa', 'Verde', 'Dourado'],
        cristais: ['Quartzo rosa', 'Esmeralda', 'Jade'],
        ervas: ['Rosa', 'Lavanda', 'Verbena'],
        arvores: ['Freixo', 'Olmo'],
        animais: ['Pomba', 'Cisne', 'Abelha']
      },
      interpretacao_astrologica: 'Vênus em Libra representa harmonia, parceria e troca equilibrada.',
      conselho: 'Pratique a generosidade. Busque equilíbrio em seus relacionamentos.',
      simbolismo: 'O X representa a troca equilibrada e a união de opostos.',
      energia_magica: 'Harmonia nos relacionamentos, generosidade, parcerias, equilíbrio.',
      uso_ritual: 'Grave em anéis de casamento. Use em rituais de união e parceria.',
      mantra: 'GEBO - Eu dou e recebo com amor, eu sou generoso, eu vivo em harmonia.'
    },
    {
      id: 'wunjo',
      nome: 'Wunjo',
      simbolo: 'ᚹ',
      nome_antigo: 'Wunjo',
      significado_literal: 'Alegria, Felicidade',
      elemento: 'Terra',
      planeta: 'Júpiter',
      signo: 'Leão',
      numero: 8,
      aett: 'freyr',
      significado_direto: ['Alegria', 'Felicidade', 'Sucesso', 'Harmonia', 'Realização'],
      significado_invertido: ['Tristeza', 'Depressão', 'Fracasso', 'Desarmonia', 'Frustração'],
      correspondencias: {
        cores: ['Amarelo', 'Dourado', 'Laranja'],
        cristais: ['Citrino', 'Topázio', 'Âmbar'],
        ervas: ['Girassol', 'Calêndula', 'Hipérico'],
        arvores: ['Freixo', 'Carvalho'],
        animais: ['Gato', 'Borboleta', 'Pássaro canoro']
      },
      interpretacao_astrologica: 'Júpiter em Leão traz alegria expansiva e sucesso radiante.',
      conselho: 'Celebre suas conquistas. Compartilhe sua alegria com outros.',
      simbolismo: 'A bandeira da vitória, representando alegria e realização.',
      energia_magica: 'Felicidade, sucesso, harmonia familiar, celebração.',
      uso_ritual: 'Grave em talismãs de felicidade. Use em rituais de celebração.',
      mantra: 'WUNJO - Eu sou feliz, eu celebro a vida, eu irradio alegria.'
    },
    // Segundo Aett - Hagal
    {
      id: 'hagalaz',
      nome: 'Hagalaz',
      simbolo: 'ᚺ',
      nome_antigo: 'Hagalaz',
      significado_literal: 'Granizo, Destruição',
      elemento: 'Água',
      planeta: 'Urano',
      signo: 'Aquário',
      numero: 9,
      aett: 'hagal',
      significado_direto: ['Destruição', 'Mudança súbita', 'Transformação', 'Libertação', 'Renovação'],
      significado_invertido: ['Caos', 'Destruição desnecessária', 'Resistência à mudança'],
      correspondencias: {
        cores: ['Branco', 'Azul gelo', 'Cinza'],
        cristais: ['Quartzo claro', 'Fluorita', 'Celestita'],
        ervas: ['Teixo', 'Cipreste', 'Artemísia'],
        arvores: ['Teixo', 'Freixo'],
        animais: ['Corvo', 'Lobo', 'Serpente']
      },
      interpretacao_astrologica: 'Urano em Aquário traz mudanças súbitas e libertação de padrões antigos.',
      conselho: 'Aceite as mudanças necessárias. Destruição pode levar à renovação.',
      simbolismo: 'O granizo que destrói mas também fertiliza a terra.',
      energia_magica: 'Banimento, quebra de padrões, transformação radical, libertação.',
      uso_ritual: 'Use em rituais de banimento. Grave para quebrar padrões negativos.',
      mantra: 'HAGALAZ - Eu aceito a mudança, eu me liberto do passado, eu me renovo.'
    },
    {
      id: 'nauthiz',
      nome: 'Nauthiz',
      simbolo: 'ᚾ',
      nome_antigo: 'Nauthiz',
      significado_literal: 'Necessidade, Resistência',
      elemento: 'Fogo',
      planeta: 'Saturno',
      signo: 'Capricórnio',
      numero: 10,
      aett: 'hagal',
      significado_direto: ['Necessidade', 'Resistência', 'Força interior', 'Paciência', 'Sobrevivência'],
      significado_invertido: ['Desespero', 'Impaciência', 'Falta de recursos', 'Fraqueza'],
      correspondencias: {
        cores: ['Preto', 'Marrom', 'Vermelho escuro'],
        cristais: ['Obsidiana', 'Hematita', 'Granada'],
        ervas: ['Urtiga', 'Cardo', 'Raiz de bardana'],
        arvores: ['Carvalho', 'Teixo'],
        animais: ['Lobo', 'Urso', 'Corvo']
      },
      interpretacao_astrologica: 'Saturno em Capricórnio ensina resistência através da disciplina e paciência.',
      conselho: 'Seja paciente nas dificuldades. Sua força interior é maior do que imagina.',
      simbolismo: 'O fogo da necessidade que forja o caráter.',
      energia_magica: 'Resistência, força interior, superação de obstáculos, paciência.',
      uso_ritual: 'Grave em amuletos de força. Use em rituais de resistência.',
      mantra: 'NAUTHIZ - Eu sou forte, eu resisto, eu supero todas as dificuldades.'
    }
    // Continuaria com as outras 14 runas...
  ];

  // Spreads de Runas
  const spreads: SpreadRuna[] = [
    {
      id: 'runa_do_dia',
      nome: 'Runa do Dia',
      descricao: 'Uma runa para orientação diária',
      posicoes: [
        { numero: 1, nome: 'Orientação', significado: 'Energia e orientação para o dia' }
      ]
    },
    {
      id: 'tres_runas',
      nome: 'Três Runas',
      descricao: 'Passado, Presente, Futuro',
      posicoes: [
        { numero: 1, nome: 'Passado', significado: 'Influências do passado' },
        { numero: 2, nome: 'Presente', significado: 'Situação atual' },
        { numero: 3, nome: 'Futuro', significado: 'Tendências futuras' }
      ]
    },
    {
      id: 'cruz_runica',
      nome: 'Cruz Rúnica',
      descricao: 'Análise completa de uma situação',
      posicoes: [
        { numero: 1, nome: 'Situação', significado: 'A situação atual' },
        { numero: 2, nome: 'Desafio', significado: 'O que você enfrenta' },
        { numero: 3, nome: 'Ação', significado: 'O que você deve fazer' },
        { numero: 4, nome: 'Resultado', significado: 'O resultado provável' }
      ]
    },
    {
      id: 'cinco_runas',
      nome: 'Cinco Runas',
      descricao: 'Análise detalhada de uma questão',
      posicoes: [
        { numero: 1, nome: 'Você', significado: 'Sua posição atual' },
        { numero: 2, nome: 'Desafio', significado: 'O que você enfrenta' },
        { numero: 3, nome: 'Passado', significado: 'Influências passadas' },
        { numero: 4, nome: 'Futuro', significado: 'Possível futuro' },
        { numero: 5, nome: 'Resultado', significado: 'O resultado final' }
      ]
    }
  ];

  // Gerar runa do dia baseada na data atual
  useEffect(() => {
    const hoje = new Date();
    const seed = hoje.getDate() + hoje.getMonth() + hoje.getFullYear();
    const indice = seed % runas.length;
    setRunaDoDia(runas[indice]);
  }, []);

  // Filtrar runas
  const runasFiltradas = runas.filter(runa => {
    const matchesSearch = runa.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         runa.significado_literal.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAett = filtroAett === 'todos' || runa.aett === filtroAett;
    return matchesSearch && matchesAett;
  });

  // Embaralhar runas para spread
  const embaralharRunas = () => {
    const spread = spreads.find(s => s.id === spreadSelecionado);
    if (!spread) return;

    const runasEmbaralhadas = [...runas].sort(() => Math.random() - 0.5);
    setRunasSpread(runasEmbaralhadas.slice(0, spread.posicoes.length));
  };

  const getAettColor = (aett: string) => {
    switch (aett) {
      case 'freyr': return 'from-green-600/20 to-yellow-600/20 border-green-500/30';
      case 'hagal': return 'from-blue-600/20 to-purple-600/20 border-blue-500/30';
      case 'tyr': return 'from-red-600/20 to-orange-600/20 border-red-500/30';
      default: return 'from-purple-600/20 to-pink-600/20 border-purple-500/30';
    }
  };

  const getElementIcon = (elemento: string) => {
    switch (elemento) {
      case 'Fogo': return '🔥';
      case 'Terra': return '🌍';
      case 'Ar': return '💨';
      case 'Água': return '💧';
      default: return '⭐';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Cabeçalho */}
      <div className="aurora-card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="aurora-title text-3xl flex items-center">
            <Zap className="w-8 h-8 mr-3" />
            Runas Nórdicas Completas
          </h1>
          <div className="text-purple-300 text-sm">
            {runasFiltradas.length} runas disponíveis
          </div>
        </div>

        <p className="aurora-text-muted mb-6">
          Explore a sabedoria ancestral das runas nórdicas com correspondências astrológicas completas. 
          Cada runa inclui interpretações planetárias, correspondências mágicas e orientações práticas.
        </p>
      </div>

      {/* Runa do Dia */}
      {runaDoDia && (
        <div className="aurora-card mb-6">
          <h2 className="aurora-title text-xl mb-4 flex items-center">
            <Sun className="w-6 h-6 mr-2" />
            Runa do Dia
          </h2>
          
          <div className={`flex items-center space-x-6 p-6 bg-gradient-to-r ${getAettColor(runaDoDia.aett)} rounded-lg border`}>
            <div className="text-6xl font-bold">{runaDoDia.simbolo}</div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-purple-100 mb-2">{runaDoDia.nome}</h3>
              <p className="text-purple-200 mb-2">{runaDoDia.significado_literal} • {runaDoDia.elemento}</p>
              <p className="text-purple-300 mb-3">{runaDoDia.conselho}</p>
              <div className="flex items-center space-x-4 text-sm">
                {runaDoDia.planeta && (
                  <span className="bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                    {runaDoDia.planeta}
                  </span>
                )}
                {runaDoDia.signo && (
                  <span className="bg-blue-600/30 px-2 py-1 rounded text-blue-200">
                    {runaDoDia.signo}
                  </span>
                )}
                <span className="bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                  Aett de {runaDoDia.aett.charAt(0).toUpperCase() + runaDoDia.aett.slice(1)}
                </span>
              </div>
            </div>
            <button
              onClick={() => setRunaSelecionada(runaDoDia)}
              className="aurora-btn-secondary"
            >
              Ver Detalhes
            </button>
          </div>
        </div>
      )}

      {/* Spreads de Runas */}
      <div className="aurora-card mb-6">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <Shuffle className="w-6 h-6 mr-2" />
          Spreads Rúnicos
        </h2>
        
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <select
            value={spreadSelecionado}
            onChange={(e) => setSpreadSelecionado(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            {spreads.map(spread => (
              <option key={spread.id} value={spread.id} className="bg-purple-900">
                {spread.nome}
              </option>
            ))}
          </select>
          
          <button
            onClick={embaralharRunas}
            className="aurora-btn-primary flex items-center"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Lançar Runas
          </button>
        </div>

        {runasSpread.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {runasSpread.map((runa, index) => {
              const spread = spreads.find(s => s.id === spreadSelecionado);
              const posicao = spread?.posicoes[index];
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className={`bg-gradient-to-br ${getAettColor(runa.aett)} backdrop-blur-sm border rounded-lg p-4 cursor-pointer hover:scale-105 transition-all duration-300`}
                  onClick={() => setRunaSelecionada(runa)}
                >
                  <div className="text-center mb-3">
                    <h4 className="text-sm font-medium text-purple-200 mb-1">{posicao?.nome}</h4>
                    <p className="text-xs text-purple-400 mb-3">{posicao?.significado}</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">{runa.simbolo}</div>
                    <h5 className="text-sm font-bold text-purple-100 mb-1">{runa.nome}</h5>
                    <p className="text-xs text-purple-300">{runa.significado_literal}</p>
                    <div className="flex items-center justify-center mt-2">
                      <span className="text-xs">{getElementIcon(runa.elemento)}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Biblioteca de Runas */}
      <div className="aurora-card mb-6">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <BookOpen className="w-6 h-6 mr-2" />
          Biblioteca Rúnica
        </h2>
        
        {/* Filtros */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Buscar runas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                       text-purple-200 placeholder-purple-400 focus:outline-none focus:border-purple-500"
            />
          </div>
          
          <select
            value={filtroAett}
            onChange={(e) => setFiltroAett(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            <option value="todos">Todos os Aetts</option>
            <option value="freyr">Aett de Freyr</option>
            <option value="hagal">Aett de Hagal</option>
            <option value="tyr">Aett de Tyr</option>
          </select>
        </div>

        {/* Grid de Runas */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
          {runasFiltradas.map((runa) => (
            <motion.div
              key={runa.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`bg-gradient-to-br ${getAettColor(runa.aett)} backdrop-blur-sm border rounded-lg p-4 cursor-pointer hover:scale-105 transition-all duration-300`}
              onClick={() => setRunaSelecionada(runa)}
            >
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">{runa.simbolo}</div>
                <h3 className="text-sm font-bold text-purple-100 mb-1">{runa.nome}</h3>
                <p className="text-xs text-purple-400 mb-2">#{runa.numero}</p>
                <div className="flex items-center justify-center space-x-1 text-xs">
                  <span>{getElementIcon(runa.elemento)}</span>
                  {runa.planeta && (
                    <span className="bg-purple-600/30 px-1 py-0.5 rounded text-purple-200">
                      {runa.planeta}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal da Runa Selecionada */}
      <AnimatePresence>
        {runaSelecionada && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setRunaSelecionada(null)}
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
                  <div className="text-8xl font-bold">{runaSelecionada.simbolo}</div>
                  <div>
                    <h2 className="aurora-title text-3xl">{runaSelecionada.nome}</h2>
                    <p className="text-purple-300 text-lg">{runaSelecionada.nome_antigo}</p>
                    <p className="text-purple-400">{runaSelecionada.significado_literal}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <span className="bg-purple-600/30 px-2 py-1 rounded text-purple-200 text-sm">
                        #{runaSelecionada.numero}
                      </span>
                      <span className="bg-blue-600/30 px-2 py-1 rounded text-blue-200 text-sm">
                        {runaSelecionada.elemento}
                      </span>
                      <span className="bg-yellow-600/30 px-2 py-1 rounded text-yellow-200 text-sm">
                        Aett de {runaSelecionada.aett.charAt(0).toUpperCase() + runaSelecionada.aett.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setRunaSelecionada(null)}
                  className="text-purple-400 hover:text-purple-200 text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Correspondências Astrológicas */}
              {(runaSelecionada.planeta || runaSelecionada.signo) && (
                <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-4 mb-6">
                  <h3 className="text-blue-300 font-medium mb-3 flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Correspondências Astrológicas
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {runaSelecionada.planeta && (
                      <div>
                        <span className="text-blue-400 font-medium">Planeta:</span>
                        <p className="text-blue-200">{runaSelecionada.planeta}</p>
                      </div>
                    )}
                    {runaSelecionada.signo && (
                      <div>
                        <span className="text-blue-400 font-medium">Signo:</span>
                        <p className="text-blue-200">{runaSelecionada.signo}</p>
                      </div>
                    )}
                  </div>
                  <div className="mt-4">
                    <span className="text-blue-400 font-medium">Interpretação Astrológica:</span>
                    <p className="text-blue-200 text-sm mt-1">{runaSelecionada.interpretacao_astrologica}</p>
                  </div>
                </div>
              )}

              {/* Significados */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-800/20 rounded-lg p-4">
                  <h4 className="text-green-300 font-medium mb-3">Significado Direto</h4>
                  <ul className="space-y-1">
                    {runaSelecionada.significado_direto.map((significado, index) => (
                      <li key={index} className="text-green-200 text-sm flex items-center">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                        {significado}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-red-800/20 rounded-lg p-4">
                  <h4 className="text-red-300 font-medium mb-3">Significado Invertido</h4>
                  <ul className="space-y-1">
                    {runaSelecionada.significado_invertido.map((significado, index) => (
                      <li key={index} className="text-red-200 text-sm flex items-center">
                        <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                        {significado}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Correspondências Mágicas */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🎨 Cores</h4>
                  <div className="flex flex-wrap gap-2">
                    {runaSelecionada.correspondencias.cores.map((cor, index) => (
                      <span key={index} className="text-xs bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                        {cor}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">💎 Cristais</h4>
                  <div className="flex flex-wrap gap-2">
                    {runaSelecionada.correspondencias.cristais.map((cristal, index) => (
                      <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {cristal}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🌿 Ervas</h4>
                  <div className="flex flex-wrap gap-2">
                    {runaSelecionada.correspondencias.ervas.map((erva, index) => (
                      <span key={index} className="text-xs bg-green-600/30 px-2 py-1 rounded text-green-200">
                        {erva}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🌳 Árvores</h4>
                  <div className="flex flex-wrap gap-2">
                    {runaSelecionada.correspondencias.arvores.map((arvore, index) => (
                      <span key={index} className="text-xs bg-green-700/30 px-2 py-1 rounded text-green-300">
                        {arvore}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🦅 Animais</h4>
                  <div className="flex flex-wrap gap-2">
                    {runaSelecionada.correspondencias.animais.map((animal, index) => (
                      <span key={index} className="text-xs bg-orange-600/30 px-2 py-1 rounded text-orange-200">
                        {animal}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Práticas Mágicas */}
              <div className="space-y-4">
                <div className="bg-yellow-800/20 border border-yellow-600/30 rounded-lg p-4">
                  <h4 className="text-yellow-300 font-medium mb-2 flex items-center">
                    <Eye className="w-4 h-4 mr-2" />
                    Simbolismo
                  </h4>
                  <p className="text-yellow-200 text-sm">{runaSelecionada.simbolismo}</p>
                </div>

                <div className="bg-indigo-800/20 border border-indigo-600/30 rounded-lg p-4">
                  <h4 className="text-indigo-300 font-medium mb-2 flex items-center">
                    <Zap className="w-4 h-4 mr-2" />
                    Energia Mágica
                  </h4>
                  <p className="text-indigo-200 text-sm">{runaSelecionada.energia_magica}</p>
                </div>

                <div className="bg-green-800/20 border border-green-600/30 rounded-lg p-4">
                  <h4 className="text-green-300 font-medium mb-2 flex items-center">
                    <Compass className="w-4 h-4 mr-2" />
                    Uso Ritual
                  </h4>
                  <p className="text-green-200 text-sm">{runaSelecionada.uso_ritual}</p>
                </div>

                <div className="bg-purple-800/20 border border-purple-600/30 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-2 flex items-center">
                    <Moon className="w-4 h-4 mr-2" />
                    Mantra Rúnico
                  </h4>
                  <p className="text-purple-200 text-sm font-medium">"{runaSelecionada.mantra}"</p>
                </div>

                <div className="bg-orange-800/20 border border-orange-600/30 rounded-lg p-4">
                  <h4 className="text-orange-300 font-medium mb-2">💫 Conselho</h4>
                  <p className="text-orange-200 text-sm">{runaSelecionada.conselho}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RunasCompleto;
