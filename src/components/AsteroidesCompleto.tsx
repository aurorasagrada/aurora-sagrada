import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Compass, Zap, Heart, Shield, Crown, Eye, Calendar } from 'lucide-react';

interface Asteroide {
  id: string;
  nome: string;
  numero: number;
  simbolo: string;
  descoberta: string;
  descobridor: string;
  periodo_orbital: string;
  diametro: string;
  posicao_atual: {
    signo: string;
    graus: number;
    casa?: number;
  };
  significado_mitologico: string;
  energia_astrologica: string;
  areas_influencia: string[];
  correspondencias: {
    cores: string[];
    cristais: string[];
    ervas: string[];
    metais: string[];
    numeros: number[];
    elementos: string[];
  };
  aspectos_positivos: string[];
  aspectos_desafiadores: string[];
  rituais_recomendados: string[];
  timing_favoravel: string[];
  mantra: string;
  afirmacao: string;
  historia_mitologica: string;
  interpretacao_nos_signos: { [signo: string]: string };
  interpretacao_nas_casas: { [casa: string]: string };
}

const AsteroidesCompleto: React.FC = () => {
  const [asteroideSelecionado, setAsteroideSelecionado] = useState<Asteroide | null>(null);
  const [filtroCategoria, setFiltroCategoria] = useState<string>('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [mostrarPosicoes, setMostrarPosicoes] = useState(true);

  // Base de dados completa dos 4 asteroides principais
  const asteroides: Asteroide[] = [
    {
      id: 'ceres',
      nome: 'Ceres',
      numero: 1,
      simbolo: '⚳',
      descoberta: '1801',
      descobridor: 'Giuseppe Piazzi',
      periodo_orbital: '4,6 anos',
      diametro: '940 km',
      posicao_atual: {
        signo: 'Capricórnio',
        graus: 15.3,
        casa: 10
      },
      significado_mitologico: 'Deusa romana da agricultura, colheitas e maternidade. Mãe de Proserpina.',
      energia_astrologica: 'Nutrição, cuidado maternal, agricultura, ciclos naturais, perda e renovação',
      areas_influencia: [
        'Maternidade e cuidado',
        'Agricultura e alimentação',
        'Ciclos naturais',
        'Perda e luto',
        'Renovação e regeneração',
        'Sustentabilidade',
        'Trabalho e produtividade'
      ],
      correspondencias: {
        cores: ['Verde', 'Marrom', 'Dourado', 'Bege'],
        cristais: ['Esmeralda', 'Peridoto', 'Jade', 'Aventurina verde', 'Quartzo fumê'],
        ervas: ['Trigo', 'Cevada', 'Milho', 'Girassol', 'Camomila', 'Melissa'],
        metais: ['Cobre', 'Bronze'],
        numeros: [1, 6, 9],
        elementos: ['Terra', 'Água']
      },
      aspectos_positivos: [
        'Capacidade de nutrir e cuidar',
        'Conexão com a natureza',
        'Produtividade e eficiência',
        'Instinto maternal forte',
        'Capacidade de regeneração',
        'Sabedoria sobre ciclos naturais'
      ],
      aspectos_desafiadores: [
        'Superproteção excessiva',
        'Dificuldade em deixar ir',
        'Tendência ao controle',
        'Preocupação obsessiva',
        'Dificuldade com mudanças',
        'Apego excessivo'
      ],
      rituais_recomendados: [
        'Rituais de fertilidade',
        'Bênçãos de colheita',
        'Cura da Terra',
        'Proteção maternal',
        'Rituais de luto e renovação',
        'Consagração de alimentos'
      ],
      timing_favoravel: [
        'Lua Cheia em signos de Terra',
        'Equinócios',
        'Época de plantio e colheita',
        'Festivais de fertilidade',
        'Rituais matinais'
      ],
      mantra: 'CERES - Eu nutro com amor, eu colho com gratidão, eu renovo com sabedoria.',
      afirmacao: 'Eu sou uma fonte inesgotável de nutrição e cuidado. Eu honro os ciclos naturais da vida.',
      historia_mitologica: 'Ceres era a deusa romana da agricultura, equivalente à Deméter grega. Quando sua filha Proserpina foi raptada por Plutão, Ceres mergulhou a Terra em inverno eterno até conseguir seu retorno parcial, criando assim as estações.',
      interpretacao_nos_signos: {
        'Áries': 'Cuidado pioneiro, maternidade independente, nutrição através da ação',
        'Touro': 'Nutrição através da estabilidade, cuidado material, conexão profunda com a terra',
        'Gêmeos': 'Comunicação nutritiva, cuidado através da educação, versatilidade maternal',
        'Câncer': 'Instinto maternal intensificado, nutrição emocional profunda, proteção do lar',
        'Leão': 'Cuidado criativo, maternidade orgulhosa, nutrição através da expressão',
        'Virgem': 'Cuidado prático, nutrição através do serviço, atenção aos detalhes',
        'Libra': 'Cuidado harmonioso, nutrição através da beleza, maternidade equilibrada',
        'Escorpião': 'Transformação através do cuidado, nutrição intensa, regeneração profunda',
        'Sagitário': 'Cuidado expansivo, nutrição através da sabedoria, maternidade filosófica',
        'Capricórnio': 'Cuidado estruturado, nutrição através da disciplina, maternidade responsável',
        'Aquário': 'Cuidado inovador, nutrição coletiva, maternidade não-convencional',
        'Peixes': 'Cuidado compassivo, nutrição espiritual, maternidade intuitiva'
      },
      interpretacao_nas_casas: {
        '1': 'Identidade maternal, aparência nutritiva, cuidado como parte da personalidade',
        '2': 'Valores relacionados ao cuidado, recursos para nutrir, segurança material',
        '3': 'Comunicação nutritiva, cuidado com irmãos, aprendizado sobre nutrição',
        '4': 'Lar como centro de nutrição, raízes familiares, cuidado ancestral',
        '5': 'Criatividade nutritiva, cuidado com filhos, expressão maternal',
        '6': 'Trabalho relacionado ao cuidado, saúde através da nutrição, serviço maternal',
        '7': 'Parcerias nutritivas, cuidado mútuo, relacionamentos maternais',
        '8': 'Transformação através do cuidado, recursos compartilhados, regeneração',
        '9': 'Filosofia do cuidado, nutrição espiritual, sabedoria maternal',
        '10': 'Carreira relacionada ao cuidado, reputação maternal, autoridade nutritiva',
        '11': 'Amizades nutritivas, cuidado coletivo, esperanças maternais',
        '12': 'Cuidado espiritual, nutrição inconsciente, sacrifício maternal'
      }
    },
    {
      id: 'palas',
      nome: 'Palas Atena',
      numero: 2,
      simbolo: '⚴',
      descoberta: '1802',
      descobridor: 'Heinrich Olbers',
      periodo_orbital: '4,6 anos',
      diametro: '545 km',
      posicao_atual: {
        signo: 'Gêmeos',
        graus: 22.7,
        casa: 3
      },
      significado_mitologico: 'Deusa grega da sabedoria, estratégia militar, artes e ofícios. Nasceu da cabeça de Zeus.',
      energia_astrologica: 'Sabedoria estratégica, criatividade intelectual, justiça, padrões e percepção',
      areas_influencia: [
        'Sabedoria e estratégia',
        'Artes e criatividade',
        'Justiça e equidade',
        'Padrões e sistemas',
        'Cura holística',
        'Política e diplomacia',
        'Invenção e inovação'
      ],
      correspondencias: {
        cores: ['Azul', 'Prata', 'Branco', 'Dourado'],
        cristais: ['Safira', 'Lápis lazúli', 'Sodalita', 'Fluorita', 'Quartzo claro'],
        ervas: ['Oliveira', 'Sálvia', 'Lavanda', 'Alecrim', 'Louro'],
        metais: ['Prata', 'Platina'],
        numeros: [2, 7, 11],
        elementos: ['Ar', 'Fogo']
      },
      aspectos_positivos: [
        'Sabedoria estratégica',
        'Criatividade intelectual',
        'Senso de justiça',
        'Capacidade de ver padrões',
        'Habilidades de cura',
        'Diplomacia eficaz'
      ],
      aspectos_desafiadores: [
        'Excesso de análise',
        'Frieza emocional',
        'Perfeccionismo',
        'Competitividade excessiva',
        'Dificuldade com intimidade',
        'Rigidez mental'
      ],
      rituais_recomendados: [
        'Rituais de sabedoria',
        'Invocação para justiça',
        'Criatividade artística',
        'Cura holística',
        'Proteção legal',
        'Desenvolvimento de estratégias'
      ],
      timing_favoravel: [
        'Lua em signos de Ar',
        'Mercúrio direto',
        'Aspectos harmoniosos com Mercúrio',
        'Horário de Mercúrio',
        'Quartas-feiras'
      ],
      mantra: 'PALAS - Eu vejo com sabedoria, eu crio com inteligência, eu ajo com estratégia.',
      afirmacao: 'Eu possuo sabedoria divina e uso minha inteligência para criar justiça e beleza no mundo.',
      historia_mitologica: 'Palas Atena nasceu totalmente formada da cabeça de Zeus, representando a sabedoria que emerge da mente divina. Era padroeira de Atenas e inventora de muitas artes e ofícios.',
      interpretacao_nos_signos: {
        'Áries': 'Sabedoria pioneira, estratégia de liderança, criatividade impulsiva',
        'Touro': 'Sabedoria prática, estratégia estável, criatividade material',
        'Gêmeos': 'Sabedoria comunicativa, estratégia versátil, criatividade intelectual',
        'Câncer': 'Sabedoria intuitiva, estratégia protetiva, criatividade emocional',
        'Leão': 'Sabedoria criativa, estratégia dramática, criatividade expressiva',
        'Virgem': 'Sabedoria analítica, estratégia detalhada, criatividade prática',
        'Libra': 'Sabedoria diplomática, estratégia equilibrada, criatividade harmoniosa',
        'Escorpião': 'Sabedoria transformadora, estratégia intensa, criatividade profunda',
        'Sagitário': 'Sabedoria filosófica, estratégia expansiva, criatividade inspirada',
        'Capricórnio': 'Sabedoria estrutural, estratégia disciplinada, criatividade ambiciosa',
        'Aquário': 'Sabedoria inovadora, estratégia revolucionária, criatividade única',
        'Peixes': 'Sabedoria compassiva, estratégia intuitiva, criatividade espiritual'
      },
      interpretacao_nas_casas: {
        '1': 'Identidade sábia, aparência intelectual, estratégia pessoal',
        '2': 'Valores intelectuais, recursos criativos, sabedoria material',
        '3': 'Comunicação sábia, aprendizado estratégico, criatividade mental',
        '4': 'Lar intelectual, raízes sábias, estratégia familiar',
        '5': 'Criatividade intelectual, filhos sábios, expressão estratégica',
        '6': 'Trabalho criativo, saúde holística, serviço sábio',
        '7': 'Parcerias intelectuais, relacionamentos estratégicos, diplomacia',
        '8': 'Transformação através da sabedoria, recursos compartilhados criativos',
        '9': 'Filosofia criativa, sabedoria superior, estratégia espiritual',
        '10': 'Carreira criativa, reputação sábia, autoridade intelectual',
        '11': 'Amizades intelectuais, grupos criativos, esperanças sábias',
        '12': 'Sabedoria espiritual, criatividade inconsciente, estratégia oculta'
      }
    },
    {
      id: 'juno',
      nome: 'Juno',
      numero: 3,
      simbolo: '⚵',
      descoberta: '1804',
      descobridor: 'Karl Harding',
      periodo_orbital: '4,4 anos',
      diametro: '320 km',
      posicao_atual: {
        signo: 'Libra',
        graus: 8.9,
        casa: 7
      },
      significado_mitologico: 'Deusa romana do casamento e rainha dos deuses. Esposa de Júpiter, protetora das mulheres casadas.',
      energia_astrologica: 'Compromisso, lealdade, casamento, parcerias, ciúme e poder feminino',
      areas_influencia: [
        'Casamento e compromisso',
        'Parcerias duradouras',
        'Lealdade e fidelidade',
        'Poder feminino',
        'Contratos e acordos',
        'Ciúme e possessividade',
        'Direitos das mulheres'
      ],
      correspondencias: {
        cores: ['Rosa', 'Púrpura', 'Branco', 'Dourado'],
        cristais: ['Quartzo rosa', 'Ametista', 'Pérola', 'Diamante', 'Turmalina rosa'],
        ervas: ['Rosa', 'Jasmim', 'Mirto', 'Íris', 'Peônia'],
        metais: ['Ouro', 'Prata'],
        numeros: [3, 6, 9],
        elementos: ['Ar', 'Água']
      },
      aspectos_positivos: [
        'Lealdade profunda',
        'Compromisso duradouro',
        'Poder de negociação',
        'Proteção dos direitos',
        'Dignidade real',
        'Sabedoria relacional'
      ],
      aspectos_desafiadores: [
        'Ciúme excessivo',
        'Possessividade',
        'Vingança',
        'Controle sobre parceiros',
        'Expectativas irreais',
        'Dependência emocional'
      ],
      rituais_recomendados: [
        'Rituais de casamento',
        'Renovação de votos',
        'Proteção de relacionamentos',
        'Cura de traições',
        'Empoderamento feminino',
        'Contratos sagrados'
      ],
      timing_favoravel: [
        'Lua Cheia em Libra',
        'Vênus em aspectos harmoniosos',
        'Sextas-feiras',
        'Horário de Vênus',
        'Festivais de casamento'
      ],
      mantra: 'JUNO - Eu me comprometo com amor, eu honro parcerias sagradas, eu reclamo meu poder.',
      afirmacao: 'Eu mereço relacionamentos baseados em respeito mútuo, lealdade e amor verdadeiro.',
      historia_mitologica: 'Juno era a rainha dos deuses romanos, esposa de Júpiter. Apesar das infidelidades do marido, mantinha sua dignidade real e protegia as instituições do casamento e da família.',
      interpretacao_nos_signos: {
        'Áries': 'Compromisso independente, liderança em parcerias, lealdade pioneira',
        'Touro': 'Compromisso estável, lealdade material, parcerias duradouras',
        'Gêmeos': 'Compromisso comunicativo, lealdade intelectual, parcerias versáteis',
        'Câncer': 'Compromisso emocional, lealdade familiar, parcerias nutritivas',
        'Leão': 'Compromisso dramático, lealdade orgulhosa, parcerias criativas',
        'Virgem': 'Compromisso prático, lealdade detalhada, parcerias de serviço',
        'Libra': 'Compromisso harmonioso, lealdade equilibrada, parcerias ideais',
        'Escorpião': 'Compromisso intenso, lealdade transformadora, parcerias profundas',
        'Sagitário': 'Compromisso filosófico, lealdade expansiva, parcerias aventureiras',
        'Capricórnio': 'Compromisso estruturado, lealdade responsável, parcerias ambiciosas',
        'Aquário': 'Compromisso inovador, lealdade única, parcerias não-convencionais',
        'Peixes': 'Compromisso compassivo, lealdade espiritual, parcerias intuitivas'
      },
      interpretacao_nas_casas: {
        '1': 'Identidade relacional, aparência comprometida, lealdade pessoal',
        '2': 'Valores relacionais, recursos compartilhados, segurança através de parcerias',
        '3': 'Comunicação leal, compromisso mental, parcerias locais',
        '4': 'Lar como base de compromisso, lealdade familiar, raízes relacionais',
        '5': 'Criatividade relacional, compromisso com filhos, expressão leal',
        '6': 'Trabalho em parceria, saúde relacional, serviço leal',
        '7': 'Parcerias intensas, casamento como foco, compromisso direto',
        '8': 'Transformação através de parcerias, recursos compartilhados, lealdade profunda',
        '9': 'Filosofia relacional, compromisso espiritual, parcerias internacionais',
        '10': 'Carreira em parceria, reputação relacional, autoridade compartilhada',
        '11': 'Amizades leais, grupos comprometidos, esperanças relacionais',
        '12': 'Compromisso espiritual, lealdade inconsciente, parcerias ocultas'
      }
    },
    {
      id: 'vesta',
      nome: 'Vesta',
      numero: 4,
      simbolo: '⚶',
      descoberta: '1807',
      descobridor: 'Heinrich Olbers',
      periodo_orbital: '3,6 anos',
      diametro: '525 km',
      posicao_atual: {
        signo: 'Virgem',
        graus: 12.1,
        casa: 6
      },
      significado_mitologico: 'Deusa romana do lar e do fogo sagrado. Virgem eterna, guardiã da chama sagrada de Roma.',
      energia_astrologica: 'Devoção, pureza, foco, serviço sagrado, sexualidade sagrada e dedicação',
      areas_influencia: [
        'Devoção e dedicação',
        'Pureza e castidade',
        'Foco e concentração',
        'Serviço sagrado',
        'Sexualidade sagrada',
        'Rituais e cerimônias',
        'Proteção do lar'
      ],
      correspondencias: {
        cores: ['Branco', 'Prata', 'Azul claro', 'Violeta'],
        cristais: ['Quartzo claro', 'Selenita', 'Ametista', 'Fluorita', 'Pedra da lua'],
        ervas: ['Sálvia branca', 'Cedro', 'Incenso', 'Mirra', 'Lavanda'],
        metais: ['Prata', 'Platina'],
        numeros: [4, 7, 12],
        elementos: ['Fogo', 'Terra']
      },
      aspectos_positivos: [
        'Devoção profunda',
        'Foco intenso',
        'Pureza de intenção',
        'Serviço desinteressado',
        'Disciplina espiritual',
        'Proteção sagrada'
      ],
      aspectos_desafiadores: [
        'Perfeccionismo extremo',
        'Isolamento excessivo',
        'Repressão sexual',
        'Fanatismo religioso',
        'Autocrítica severa',
        'Dificuldade com intimidade'
      ],
      rituais_recomendados: [
        'Consagração do lar',
        'Rituais de purificação',
        'Meditação focada',
        'Serviço espiritual',
        'Proteção sagrada',
        'Renovação de votos espirituais'
      ],
      timing_favoravel: [
        'Lua Nova',
        'Horários de silêncio',
        'Madrugada',
        'Festivais de purificação',
        'Equinócios'
      ],
      mantra: 'VESTA - Eu me dedico ao sagrado, eu mantenho a chama pura, eu sirvo com devoção.',
      afirmacao: 'Eu honro o sagrado em mim e ao meu redor. Minha devoção é uma fonte de poder espiritual.',
      historia_mitologica: 'Vesta era a deusa do lar e do fogo sagrado. Suas sacerdotisas, as Vestais, mantinham acesa a chama sagrada de Roma e faziam votos de castidade por 30 anos.',
      interpretacao_nos_signos: {
        'Áries': 'Devoção pioneira, foco na ação, serviço independente',
        'Touro': 'Devoção estável, foco material, serviço prático',
        'Gêmeos': 'Devoção comunicativa, foco mental, serviço educativo',
        'Câncer': 'Devoção emocional, foco no lar, serviço nutritivo',
        'Leão': 'Devoção criativa, foco dramático, serviço expressivo',
        'Virgem': 'Devoção pura, foco detalhado, serviço perfeito',
        'Libra': 'Devoção harmoniosa, foco equilibrado, serviço diplomático',
        'Escorpião': 'Devoção intensa, foco transformador, serviço profundo',
        'Sagitário': 'Devoção filosófica, foco expansivo, serviço inspirador',
        'Capricórnio': 'Devoção estruturada, foco disciplinado, serviço responsável',
        'Aquário': 'Devoção inovadora, foco único, serviço humanitário',
        'Peixes': 'Devoção compassiva, foco espiritual, serviço sacrificial'
      },
      interpretacao_nas_casas: {
        '1': 'Identidade devota, aparência pura, foco pessoal',
        '2': 'Valores espirituais, recursos sagrados, segurança através da devoção',
        '3': 'Comunicação sagrada, aprendizado devoto, foco mental',
        '4': 'Lar sagrado, raízes espirituais, devoção familiar',
        '5': 'Criatividade sagrada, devoção aos filhos, expressão pura',
        '6': 'Trabalho sagrado, saúde através da purificação, serviço devoto',
        '7': 'Parcerias espirituais, relacionamentos puros, compromisso sagrado',
        '8': 'Transformação através da devoção, recursos espirituais, regeneração',
        '9': 'Filosofia sagrada, devoção espiritual, foco superior',
        '10': 'Carreira sagrada, reputação pura, autoridade espiritual',
        '11': 'Amizades espirituais, grupos devotos, esperanças sagradas',
        '12': 'Devoção espiritual, serviço oculto, foco transcendente'
      }
    }
  ];

  // Filtrar asteroides
  const asteroidesFiltrados = asteroides.filter(asteroide => {
    const matchesSearch = asteroide.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asteroide.energia_astrologica.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategoria = filtroCategoria === 'todos' || 
                            asteroide.areas_influencia.some(area => 
                              area.toLowerCase().includes(filtroCategoria.toLowerCase())
                            );
    return matchesSearch && matchesCategoria;
  });

  const getAsteroideColor = (id: string): string => {
    const cores = {
      'ceres': 'from-green-600/20 to-yellow-600/20 border-green-500/30',
      'palas': 'from-blue-600/20 to-purple-600/20 border-blue-500/30',
      'juno': 'from-pink-600/20 to-rose-600/20 border-pink-500/30',
      'vesta': 'from-purple-600/20 to-indigo-600/20 border-purple-500/30'
    };
    return cores[id as keyof typeof cores] || 'from-purple-600/20 to-pink-600/20 border-purple-500/30';
  };

  const getAsteroideIcon = (id: string) => {
    const icones = {
      'ceres': <Crown className="w-6 h-6" />,
      'palas': <Eye className="w-6 h-6" />,
      'juno': <Heart className="w-6 h-6" />,
      'vesta': <Zap className="w-6 h-6" />
    };
    return icones[id as keyof typeof icones] || <Star className="w-6 h-6" />;
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Cabeçalho */}
      <div className="aurora-card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="aurora-title text-3xl flex items-center">
            <Star className="w-8 h-8 mr-3" />
            Asteroides Astrológicos
          </h1>
          <div className="text-purple-300 text-sm">
            {asteroidesFiltrados.length} asteroides disponíveis
          </div>
        </div>

        <p className="aurora-text-muted mb-6">
          Explore os quatro asteroides principais da astrologia: Ceres, Palas, Juno e Vesta. 
          Cada um representa aspectos únicos da experiência humana e oferece insights profundos 
          sobre nutrição, sabedoria, relacionamentos e devoção espiritual.
        </p>

        {/* Filtros */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Buscar asteroides..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                       text-purple-200 placeholder-purple-400 focus:outline-none focus:border-purple-500"
            />
          </div>
          
          <select
            value={filtroCategoria}
            onChange={(e) => setFiltroCategoria(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            <option value="todos">Todas as Áreas</option>
            <option value="maternidade">Maternidade</option>
            <option value="sabedoria">Sabedoria</option>
            <option value="relacionamentos">Relacionamentos</option>
            <option value="espiritualidade">Espiritualidade</option>
            <option value="criatividade">Criatividade</option>
            <option value="cura">Cura</option>
          </select>

          <label className="flex items-center space-x-2 text-purple-200">
            <input
              type="checkbox"
              checked={mostrarPosicoes}
              onChange={(e) => setMostrarPosicoes(e.target.checked)}
              className="rounded border-purple-700 bg-purple-900/30"
            />
            <span>Mostrar posições atuais</span>
          </label>
        </div>
      </div>

      {/* Posições Atuais */}
      {mostrarPosicoes && (
        <div className="aurora-card mb-6">
          <h2 className="aurora-title text-xl mb-4 flex items-center">
            <Compass className="w-6 h-6 mr-2" />
            Posições Atuais dos Asteroides
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {asteroides.map((asteroide) => (
              <motion.div
                key={asteroide.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: asteroides.indexOf(asteroide) * 0.1 }}
                className={`bg-gradient-to-br ${getAsteroideColor(asteroide.id)} backdrop-blur-sm border rounded-lg p-4`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-purple-100">{asteroide.nome}</h3>
                  <div className="text-purple-300">{getAsteroideIcon(asteroide.id)}</div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-purple-400">Signo:</span>
                    <span className="text-purple-200">{asteroide.posicao_atual.signo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-purple-400">Graus:</span>
                    <span className="text-purple-200">{asteroide.posicao_atual.graus.toFixed(1)}°</span>
                  </div>
                  {asteroide.posicao_atual.casa && (
                    <div className="flex justify-between">
                      <span className="text-purple-400">Casa:</span>
                      <span className="text-purple-200">{asteroide.posicao_atual.casa}ª</span>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => setAsteroideSelecionado(asteroide)}
                  className="w-full mt-3 aurora-btn-secondary text-sm"
                >
                  Ver Detalhes
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Grid de Asteroides */}
      <div className="aurora-card">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <Calendar className="w-6 h-6 mr-2" />
          Biblioteca de Asteroides
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {asteroidesFiltrados.map((asteroide) => (
            <motion.div
              key={asteroide.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: asteroidesFiltrados.indexOf(asteroide) * 0.1 }}
              className={`bg-gradient-to-br ${getAsteroideColor(asteroide.id)} backdrop-blur-sm border rounded-lg p-6 cursor-pointer hover:scale-105 transition-all duration-300`}
              onClick={() => setAsteroideSelecionado(asteroide)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-4xl">{asteroide.simbolo}</div>
                  <div>
                    <h3 className="text-xl font-bold text-purple-100">{asteroide.nome}</h3>
                    <p className="text-purple-300 text-sm">#{asteroide.numero} • {asteroide.descoberta}</p>
                  </div>
                </div>
                <div className="text-purple-300">{getAsteroideIcon(asteroide.id)}</div>
              </div>
              
              <p className="text-purple-200 text-sm mb-4 line-clamp-2">
                {asteroide.energia_astrologica}
              </p>
              
              <div className="space-y-3">
                <div>
                  <span className="text-purple-400 text-sm font-medium">Áreas de Influência:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {asteroide.areas_influencia.slice(0, 3).map((area, index) => (
                      <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {area}
                      </span>
                    ))}
                    {asteroide.areas_influencia.length > 3 && (
                      <span className="text-xs text-purple-400">+{asteroide.areas_influencia.length - 3}</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-purple-400">Período Orbital:</span>
                  <span className="text-purple-200">{asteroide.periodo_orbital}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-purple-400">Diâmetro:</span>
                  <span className="text-purple-200">{asteroide.diametro}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal do Asteroide Selecionado */}
      <AnimatePresence>
        {asteroideSelecionado && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setAsteroideSelecionado(null)}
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
                  <div className="text-8xl">{asteroideSelecionado.simbolo}</div>
                  <div>
                    <h2 className="aurora-title text-3xl">{asteroideSelecionado.nome}</h2>
                    <p className="text-purple-300 text-lg">Asteroide #{asteroideSelecionado.numero}</p>
                    <p className="text-purple-400">Descoberto por {asteroideSelecionado.descobridor} em {asteroideSelecionado.descoberta}</p>
                  </div>
                </div>
                <button
                  onClick={() => setAsteroideSelecionado(null)}
                  className="text-purple-400 hover:text-purple-200 text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Informações Básicas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h3 className="text-purple-300 font-medium mb-3">Dados Astronômicos</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-purple-400">Período Orbital:</span>
                      <span className="text-purple-200">{asteroideSelecionado.periodo_orbital}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Diâmetro:</span>
                      <span className="text-purple-200">{asteroideSelecionado.diametro}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Descobridor:</span>
                      <span className="text-purple-200">{asteroideSelecionado.descobridor}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h3 className="text-purple-300 font-medium mb-3">Posição Atual</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-purple-400">Signo:</span>
                      <span className="text-purple-200">{asteroideSelecionado.posicao_atual.signo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Graus:</span>
                      <span className="text-purple-200">{asteroideSelecionado.posicao_atual.graus.toFixed(1)}°</span>
                    </div>
                    {asteroideSelecionado.posicao_atual.casa && (
                      <div className="flex justify-between">
                        <span className="text-purple-400">Casa:</span>
                        <span className="text-purple-200">{asteroideSelecionado.posicao_atual.casa}ª Casa</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* História Mitológica */}
              <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-4 mb-6">
                <h3 className="text-blue-300 font-medium mb-3 flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  História Mitológica
                </h3>
                <p className="text-blue-200 text-sm mb-3">{asteroideSelecionado.significado_mitologico}</p>
                <p className="text-blue-200 text-sm">{asteroideSelecionado.historia_mitologica}</p>
              </div>

              {/* Energia Astrológica */}
              <div className="bg-yellow-800/20 border border-yellow-600/30 rounded-lg p-4 mb-6">
                <h3 className="text-yellow-300 font-medium mb-3 flex items-center">
                  <Zap className="w-5 h-5 mr-2" />
                  Energia Astrológica
                </h3>
                <p className="text-yellow-200 text-sm">{asteroideSelecionado.energia_astrologica}</p>
              </div>

              {/* Áreas de Influência */}
              <div className="mb-6">
                <h3 className="text-purple-300 font-medium mb-3">Áreas de Influência</h3>
                <div className="flex flex-wrap gap-2">
                  {asteroideSelecionado.areas_influencia.map((area, index) => (
                    <span key={index} className="text-sm bg-purple-600/30 px-3 py-1 rounded text-purple-200">
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Correspondências */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🎨 Cores</h4>
                  <div className="flex flex-wrap gap-2">
                    {asteroideSelecionado.correspondencias.cores.map((cor, index) => (
                      <span key={index} className="text-xs bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                        {cor}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">💎 Cristais</h4>
                  <div className="flex flex-wrap gap-2">
                    {asteroideSelecionado.correspondencias.cristais.map((cristal, index) => (
                      <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {cristal}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🌿 Ervas</h4>
                  <div className="flex flex-wrap gap-2">
                    {asteroideSelecionado.correspondencias.ervas.map((erva, index) => (
                      <span key={index} className="text-xs bg-green-600/30 px-2 py-1 rounded text-green-200">
                        {erva}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">⚡ Metais</h4>
                  <div className="flex flex-wrap gap-2">
                    {asteroideSelecionado.correspondencias.metais.map((metal, index) => (
                      <span key={index} className="text-xs bg-gray-600/30 px-2 py-1 rounded text-gray-200">
                        {metal}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🔢 Números</h4>
                  <div className="flex flex-wrap gap-2">
                    {asteroideSelecionado.correspondencias.numeros.map((numero, index) => (
                      <span key={index} className="text-xs bg-blue-600/30 px-2 py-1 rounded text-blue-200">
                        {numero}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🌟 Elementos</h4>
                  <div className="flex flex-wrap gap-2">
                    {asteroideSelecionado.correspondencias.elementos.map((elemento, index) => (
                      <span key={index} className="text-xs bg-orange-600/30 px-2 py-1 rounded text-orange-200">
                        {elemento}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Aspectos */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-800/20 border border-green-600/30 rounded-lg p-4">
                  <h4 className="text-green-300 font-medium mb-3">✅ Aspectos Positivos</h4>
                  <ul className="space-y-1">
                    {asteroideSelecionado.aspectos_positivos.map((aspecto, index) => (
                      <li key={index} className="text-green-200 text-sm flex items-center">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                        {aspecto}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-red-800/20 border border-red-600/30 rounded-lg p-4">
                  <h4 className="text-red-300 font-medium mb-3">⚠️ Aspectos Desafiadores</h4>
                  <ul className="space-y-1">
                    {asteroideSelecionado.aspectos_desafiadores.map((aspecto, index) => (
                      <li key={index} className="text-red-200 text-sm flex items-center">
                        <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                        {aspecto}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Práticas Espirituais */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-indigo-800/20 border border-indigo-600/30 rounded-lg p-4">
                  <h4 className="text-indigo-300 font-medium mb-3">🔮 Rituais Recomendados</h4>
                  <div className="flex flex-wrap gap-2">
                    {asteroideSelecionado.rituais_recomendados.map((ritual, index) => (
                      <span key={index} className="text-xs bg-indigo-600/30 px-2 py-1 rounded text-indigo-200">
                        {ritual}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-teal-800/20 border border-teal-600/30 rounded-lg p-4">
                  <h4 className="text-teal-300 font-medium mb-3">⏰ Timing Favorável</h4>
                  <div className="flex flex-wrap gap-2">
                    {asteroideSelecionado.timing_favoravel.map((timing, index) => (
                      <span key={index} className="text-xs bg-teal-600/30 px-2 py-1 rounded text-teal-200">
                        {timing}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mantra e Afirmação */}
              <div className="space-y-4">
                <div className="bg-purple-800/20 border border-purple-600/30 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-2">🕉️ Mantra</h4>
                  <p className="text-purple-200 text-sm font-medium italic">"{asteroideSelecionado.mantra}"</p>
                </div>

                <div className="bg-pink-800/20 border border-pink-600/30 rounded-lg p-4">
                  <h4 className="text-pink-300 font-medium mb-2">💫 Afirmação</h4>
                  <p className="text-pink-200 text-sm">"{asteroideSelecionado.afirmacao}"</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AsteroidesCompleto;
