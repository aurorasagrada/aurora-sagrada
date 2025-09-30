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
    numeros: number[];
  };
  magia: {
    rituais: string[];
    timing: string;
    invocacao: string;
    mantra: string;
    proposito: string[];
  };
  anatomia: string[];
  tarot: string;
  decanatos: {
    primeiro: string;
    segundo: string;
    terceiro: string;
  };
  polaridade: string;
  casa_natural: number;
}

const ZodiacalCompleto: React.FC = () => {
  const [selectedSign, setSelectedSign] = useState<SignoZodiacal | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedElement, setSelectedElement] = useState<string>('todos');

  // Dados completos dos 12 signos zodiacais
  const signosZodiacais: SignoZodiacal[] = [
    {
      id: 'aries',
      nome: 'Áries',
      simbolo: '♈',
      elemento: 'Fogo',
      modalidade: 'Cardeal',
      planeta: 'Marte',
      periodo: '21 de Março - 19 de Abril',
      polaridade: 'Masculino',
      casa_natural: 1,
      caracteristicas: ['Pioneiro', 'Corajoso', 'Impulsivo', 'Líder natural', 'Energético', 'Independente', 'Competitivo'],
      correspondencias: {
        cristais: ['Rubi', 'Hematita', 'Jaspe Vermelho', 'Granada', 'Diamante', 'Cornalina', 'Magnetita'],
        ervas: ['Pimenta', 'Gengibre', 'Alho', 'Urtiga', 'Cardamomo', 'Mostarda', 'Cebola'],
        cores: ['Vermelho', 'Laranja', 'Escarlate', 'Carmesim'],
        incensos: ['Dragão', 'Canela', 'Pimenta', 'Cravo'],
        metais: ['Ferro', 'Aço'],
        numeros: [1, 8, 17, 26]
      },
      magia: {
        rituais: ['Coragem', 'Liderança', 'Novos começos', 'Proteção guerreira', 'Superação de obstáculos'],
        timing: 'Terça-feira, hora de Marte, lua crescente, primavera',
        invocacao: 'Ó Marte guerreiro, desperta em mim a coragem do carneiro. Que tua força ardente me guie em novos caminhos e me conceda a bravura para enfrentar qualquer desafio.',
        mantra: 'RAM - Eu sou força, eu sou coragem, eu sou o pioneiro do meu destino.',
        proposito: ['Iniciar projetos', 'Desenvolver liderança', 'Superar medos', 'Conquistar objetivos']
      },
      anatomia: ['Cabeça', 'Rosto', 'Cérebro', 'Olhos', 'Músculos faciais'],
      tarot: 'O Imperador',
      decanatos: {
        primeiro: 'Marte em Áries - Força pura e iniciativa',
        segundo: 'Sol em Áries - Liderança e autoridade',
        terceiro: 'Vênus em Áries - Conquista através do charme'
      }
    },
    {
      id: 'touro',
      nome: 'Touro',
      simbolo: '♉',
      elemento: 'Terra',
      modalidade: 'Fixo',
      planeta: 'Vênus',
      periodo: '20 de Abril - 20 de Maio',
      polaridade: 'Feminino',
      casa_natural: 2,
      caracteristicas: ['Estável', 'Sensual', 'Determinado', 'Prático', 'Paciente', 'Leal', 'Materialista'],
      correspondencias: {
        cristais: ['Esmeralda', 'Quartzo Rosa', 'Jade', 'Malaquita', 'Turmalina Verde', 'Aventurina', 'Rodocrosita'],
        ervas: ['Rosa', 'Violeta', 'Tomilho', 'Sálvia', 'Maçã', 'Morango', 'Hibisco'],
        cores: ['Verde', 'Rosa', 'Marrom Terra', 'Bege'],
        incensos: ['Rosa', 'Sândalo', 'Patchouli', 'Ylang-ylang'],
        metais: ['Cobre', 'Bronze'],
        numeros: [2, 6, 15, 24]
      },
      magia: {
        rituais: ['Prosperidade', 'Amor', 'Estabilidade', 'Fertilidade', 'Abundância material'],
        timing: 'Sexta-feira, hora de Vênus, lua cheia, primavera tardia',
        invocacao: 'Ó Vênus bela, concede-me a força do touro. Que tua beleza e abundância floresçam em minha vida, trazendo estabilidade e prosperidade duradoura.',
        mantra: 'VAM - Eu sou estabilidade, eu sou abundância, eu sou a terra fértil.',
        proposito: ['Atrair prosperidade', 'Fortalecer relacionamentos', 'Criar estabilidade', 'Manifestar abundância']
      },
      anatomia: ['Pescoço', 'Garganta', 'Cordas vocais', 'Tireóide', 'Mandíbula'],
      tarot: 'O Hierofante',
      decanatos: {
        primeiro: 'Vênus em Touro - Beleza e sensualidade',
        segundo: 'Mercúrio em Touro - Comunicação prática',
        terceiro: 'Saturno em Touro - Estrutura e perseverança'
      }
    },
    {
      id: 'gemeos',
      nome: 'Gêmeos',
      simbolo: '♊',
      elemento: 'Ar',
      modalidade: 'Mutável',
      planeta: 'Mercúrio',
      periodo: '21 de Maio - 20 de Junho',
      polaridade: 'Masculino',
      casa_natural: 3,
      caracteristicas: ['Comunicativo', 'Versátil', 'Intelectual', 'Curioso', 'Adaptável', 'Espirituoso', 'Inquieto'],
      correspondencias: {
        cristais: ['Ágata', 'Citrino', 'Topázio', 'Fluorita', 'Sodalita', 'Calcita Azul', 'Amazonita'],
        ervas: ['Lavanda', 'Hortelã', 'Manjericão', 'Erva-doce', 'Verbena', 'Alcaravia', 'Endro'],
        cores: ['Amarelo', 'Azul Claro', 'Prata', 'Multicolorido'],
        incensos: ['Lavanda', 'Eucalipto', 'Hortelã', 'Bergamota'],
        metais: ['Mercúrio', 'Prata'],
        numeros: [3, 12, 21, 30]
      },
      magia: {
        rituais: ['Comunicação', 'Estudos', 'Viagens', 'Versatilidade', 'Conexões sociais'],
        timing: 'Quarta-feira, hora de Mercúrio, lua crescente, final da primavera',
        invocacao: 'Ó Mercúrio veloz, desperta em mim a agilidade dos gêmeos. Que tua sabedoria ilumine minha mente e tua eloquência flua através de minhas palavras.',
        mantra: 'HAM - Eu sou comunicação, eu sou conhecimento, eu sou a ponte entre mundos.',
        proposito: ['Melhorar comunicação', 'Expandir conhecimento', 'Facilitar viagens', 'Criar conexões']
      },
      anatomia: ['Pulmões', 'Braços', 'Mãos', 'Sistema nervoso', 'Ombros'],
      tarot: 'Os Amantes',
      decanatos: {
        primeiro: 'Mercúrio em Gêmeos - Comunicação pura',
        segundo: 'Vênus em Gêmeos - Charme e diplomacia',
        terceiro: 'Urano em Gêmeos - Inovação e originalidade'
      }
    },
    {
      id: 'cancer',
      nome: 'Câncer',
      simbolo: '♋',
      elemento: 'Água',
      modalidade: 'Cardeal',
      planeta: 'Lua',
      periodo: '21 de Junho - 22 de Julho',
      polaridade: 'Feminino',
      casa_natural: 4,
      caracteristicas: ['Intuitivo', 'Protetor', 'Emocional', 'Maternal', 'Sensível', 'Nostálgico', 'Carinhoso'],
      correspondencias: {
        cristais: ['Pedra da Lua', 'Pérola', 'Selenita', 'Quartzo Rosa', 'Amazonita', 'Calcita Azul', 'Opala'],
        ervas: ['Jasmim', 'Lírio', 'Camomila', 'Melissa', 'Artemísia', 'Gardênia', 'Íris'],
        cores: ['Prateado', 'Branco', 'Azul Claro', 'Pérola'],
        incensos: ['Jasmim', 'Lótus', 'Mirra', 'Eucalipto'],
        metais: ['Prata', 'Platina'],
        numeros: [4, 7, 16, 25]
      },
      magia: {
        rituais: ['Proteção familiar', 'Intuição', 'Cura emocional', 'Magia lunar', 'Conexão ancestral'],
        timing: 'Segunda-feira, hora da Lua, lua cheia, verão',
        invocacao: 'Ó Lua prateada, desperta em mim a proteção do caranguejo. Que tua luz ilumine meu lar e tua sabedoria guie minha intuição.',
        mantra: 'LAM - Eu sou proteção, eu sou intuição, eu sou o lar sagrado.',
        proposito: ['Proteger família', 'Desenvolver intuição', 'Curar emoções', 'Fortalecer vínculos']
      },
      anatomia: ['Estômago', 'Seios', 'Sistema digestivo', 'Útero', 'Costelas'],
      tarot: 'A Carruagem',
      decanatos: {
        primeiro: 'Lua em Câncer - Intuição e proteção',
        segundo: 'Escorpião em Câncer - Profundidade emocional',
        terceiro: 'Peixes em Câncer - Compaixão e espiritualidade'
      }
    },
    {
      id: 'leao',
      nome: 'Leão',
      simbolo: '♌',
      elemento: 'Fogo',
      modalidade: 'Fixo',
      planeta: 'Sol',
      periodo: '23 de Julho - 22 de Agosto',
      polaridade: 'Masculino',
      casa_natural: 5,
      caracteristicas: ['Majestoso', 'Criativo', 'Generoso', 'Orgulhoso', 'Dramático', 'Leal', 'Carismático'],
      correspondencias: {
        cristais: ['Citrino', 'Topázio Dourado', 'Âmbar', 'Olho de Tigre', 'Pirita', 'Heliodoro', 'Quartzo Dourado'],
        ervas: ['Girassol', 'Calêndula', 'Louro', 'Canela', 'Açafrão', 'Camomila', 'Angélica'],
        cores: ['Dourado', 'Amarelo', 'Laranja', 'Ouro'],
        incensos: ['Olíbano', 'Copal', 'Sândalo', 'Benjoim'],
        metais: ['Ouro', 'Bronze'],
        numeros: [5, 1, 19, 28]
      },
      magia: {
        rituais: ['Liderança', 'Criatividade', 'Sucesso', 'Autoestima', 'Reconhecimento'],
        timing: 'Domingo, hora do Sol, meio-dia, verão pleno',
        invocacao: 'Ó Sol radiante, desperta em mim a majestade do leão. Que tua luz dourada ilumine meu reino e tua força me conceda liderança natural.',
        mantra: 'OM - Eu sou poder, eu sou criatividade, eu sou o rei do meu destino.',
        proposito: ['Desenvolver liderança', 'Expressar criatividade', 'Conquistar reconhecimento', 'Fortalecer autoestima']
      },
      anatomia: ['Coração', 'Coluna vertebral', 'Costas', 'Sistema circulatório'],
      tarot: 'A Força',
      decanatos: {
        primeiro: 'Sol em Leão - Poder e autoridade',
        segundo: 'Júpiter em Leão - Generosidade e expansão',
        terceiro: 'Marte em Leão - Coragem e determinação'
      }
    },
    {
      id: 'virgem',
      nome: 'Virgem',
      simbolo: '♍',
      elemento: 'Terra',
      modalidade: 'Mutável',
      planeta: 'Mercúrio',
      periodo: '23 de Agosto - 22 de Setembro',
      polaridade: 'Feminino',
      casa_natural: 6,
      caracteristicas: ['Analítico', 'Perfeccionista', 'Prático', 'Modesto', 'Eficiente', 'Crítico', 'Prestativo'],
      correspondencias: {
        cristais: ['Safira', 'Amazonita', 'Sodalita', 'Cornalina', 'Jaspe', 'Peridoto', 'Cianita'],
        ervas: ['Lavanda', 'Valeriana', 'Erva-doce', 'Melissa', 'Dill', 'Salsa', 'Aveia'],
        cores: ['Azul Marinho', 'Marrom', 'Verde Escuro', 'Bege'],
        incensos: ['Sândalo', 'Cedro', 'Patchouli', 'Cipreste'],
        metais: ['Mercúrio', 'Níquel'],
        numeros: [6, 15, 24, 33]
      },
      magia: {
        rituais: ['Purificação', 'Cura', 'Organização', 'Análise', 'Perfeição'],
        timing: 'Quarta-feira, hora de Mercúrio, lua minguante, final do verão',
        invocacao: 'Ó Mercúrio sábio, desperta em mim a precisão da virgem. Que tua sabedoria purifique meu ser e tua análise aperfeiçoe meus caminhos.',
        mantra: 'SO HUM - Eu sou pureza, eu sou perfeição, eu sou a ordem divina.',
        proposito: ['Purificar energias', 'Organizar vida', 'Melhorar saúde', 'Aperfeiçoar habilidades']
      },
      anatomia: ['Intestinos', 'Sistema digestivo', 'Abdômen', 'Baço', 'Pâncreas'],
      tarot: 'O Eremita',
      decanatos: {
        primeiro: 'Mercúrio em Virgem - Análise e precisão',
        segundo: 'Capricórnio em Virgem - Estrutura e método',
        terceiro: 'Touro em Virgem - Praticidade e persistência'
      }
    },
    {
      id: 'libra',
      nome: 'Libra',
      simbolo: '♎',
      elemento: 'Ar',
      modalidade: 'Cardeal',
      planeta: 'Vênus',
      periodo: '23 de Setembro - 22 de Outubro',
      polaridade: 'Masculino',
      casa_natural: 7,
      caracteristicas: ['Equilibrado', 'Diplomático', 'Harmonioso', 'Justo', 'Sociável', 'Indeciso', 'Estético'],
      correspondencias: {
        cristais: ['Quartzo Rosa', 'Jade', 'Lápis Lazúli', 'Turmalina Rosa', 'Opala', 'Kunzita', 'Prehnita'],
        ervas: ['Rosa', 'Violeta', 'Tomilho', 'Menta', 'Bergamota', 'Gerânio', 'Lírio'],
        cores: ['Rosa', 'Verde Claro', 'Azul Pastel', 'Lavanda'],
        incensos: ['Rosa', 'Ylang-ylang', 'Gerânio', 'Sândalo'],
        metais: ['Cobre', 'Bronze'],
        numeros: [7, 16, 25, 34]
      },
      magia: {
        rituais: ['Harmonia', 'Justiça', 'Relacionamentos', 'Beleza', 'Equilíbrio'],
        timing: 'Sexta-feira, hora de Vênus, lua crescente, equinócio de outono',
        invocacao: 'Ó Vênus harmoniosa, desperta em mim o equilíbrio da balança. Que tua justiça guie minhas decisões e tua beleza harmonize meus relacionamentos.',
        mantra: 'YAM - Eu sou equilíbrio, eu sou harmonia, eu sou a justiça divina.',
        proposito: ['Harmonizar relacionamentos', 'Buscar justiça', 'Criar beleza', 'Equilibrar energias']
      },
      anatomia: ['Rins', 'Bexiga', 'Região lombar', 'Glândulas suprarrenais'],
      tarot: 'A Justiça',
      decanatos: {
        primeiro: 'Vênus em Libra - Harmonia e beleza',
        segundo: 'Aquário em Libra - Inovação social',
        terceiro: 'Gêmeos em Libra - Comunicação diplomática'
      }
    },
    {
      id: 'escorpiao',
      nome: 'Escorpião',
      simbolo: '♏',
      elemento: 'Água',
      modalidade: 'Fixo',
      planeta: 'Plutão/Marte',
      periodo: '23 de Outubro - 21 de Novembro',
      polaridade: 'Feminino',
      casa_natural: 8,
      caracteristicas: ['Intenso', 'Misterioso', 'Transformador', 'Magnético', 'Investigativo', 'Apaixonado', 'Regenerativo'],
      correspondencias: {
        cristais: ['Obsidiana', 'Turmalina Preta', 'Granada', 'Hematita', 'Labradorita', 'Moldavita', 'Topázio Imperial'],
        ervas: ['Artemísia', 'Mandrágora', 'Pimenta', 'Gengibre', 'Alho', 'Cebola', 'Urtiga'],
        cores: ['Vermelho Escuro', 'Preto', 'Bordô', 'Magenta'],
        incensos: ['Mirra', 'Patchouli', 'Dragão', 'Copal Negro'],
        metais: ['Ferro', 'Plutônio', 'Aço'],
        numeros: [8, 13, 22, 31]
      },
      magia: {
        rituais: ['Transformação', 'Proteção', 'Mistérios', 'Regeneração', 'Poder oculto'],
        timing: 'Terça-feira, hora de Marte/Plutão, lua nova, outono',
        invocacao: 'Ó Plutão transformador, desperta em mim o poder do escorpião. Que tua força regenere meu ser e teus mistérios revelem a verdade oculta.',
        mantra: 'KRIM - Eu sou transformação, eu sou poder, eu sou a morte e o renascimento.',
        proposito: ['Transformar situações', 'Acessar poder oculto', 'Regenerar energias', 'Investigar mistérios']
      },
      anatomia: ['Órgãos reprodutivos', 'Bexiga', 'Reto', 'Sistema excretor'],
      tarot: 'A Morte',
      decanatos: {
        primeiro: 'Plutão em Escorpião - Transformação profunda',
        segundo: 'Peixes em Escorpião - Intuição mística',
        terceiro: 'Câncer em Escorpião - Proteção emocional'
      }
    },
    {
      id: 'sagitario',
      nome: 'Sagitário',
      simbolo: '♐',
      elemento: 'Fogo',
      modalidade: 'Mutável',
      planeta: 'Júpiter',
      periodo: '22 de Novembro - 21 de Dezembro',
      polaridade: 'Masculino',
      casa_natural: 9,
      caracteristicas: ['Aventureiro', 'Filosófico', 'Otimista', 'Livre', 'Expansivo', 'Honesto', 'Explorador'],
      correspondencias: {
        cristais: ['Turquesa', 'Lápis Lazúli', 'Sodalita', 'Safira', 'Ametista', 'Azurita', 'Tanzanita'],
        ervas: ['Sálvia', 'Cedro', 'Carvalho', 'Hissopo', 'Noz-moscada', 'Anis', 'Junípero'],
        cores: ['Azul Real', 'Púrpura', 'Turquesa', 'Violeta'],
        incensos: ['Cedro', 'Sândalo', 'Olíbano', 'Copal'],
        metais: ['Estanho', 'Bronze'],
        numeros: [9, 18, 27, 36]
      },
      magia: {
        rituais: ['Expansão', 'Sabedoria', 'Viagens', 'Filosofia', 'Aventura'],
        timing: 'Quinta-feira, hora de Júpiter, lua crescente, início do inverno',
        invocacao: 'Ó Júpiter expansivo, desperta em mim a aventura do centauro. Que tua sabedoria amplie meus horizontes e tua flecha aponte para a verdade.',
        mantra: 'OM GANAPATAYE NAMAHA - Eu sou expansão, eu sou sabedoria, eu sou o explorador do infinito.',
        proposito: ['Expandir consciência', 'Buscar sabedoria', 'Facilitar viagens', 'Desenvolver filosofia']
      },
      anatomia: ['Quadris', 'Coxas', 'Fígado', 'Sistema nervoso autônomo'],
      tarot: 'A Temperança',
      decanatos: {
        primeiro: 'Júpiter em Sagitário - Expansão e sabedoria',
        segundo: 'Áries em Sagitário - Aventura e coragem',
        terceiro: 'Leão em Sagitário - Liderança filosófica'
      }
    },
    {
      id: 'capricornio',
      nome: 'Capricórnio',
      simbolo: '♑',
      elemento: 'Terra',
      modalidade: 'Cardeal',
      planeta: 'Saturno',
      periodo: '22 de Dezembro - 19 de Janeiro',
      polaridade: 'Feminino',
      casa_natural: 10,
      caracteristicas: ['Ambicioso', 'Disciplinado', 'Responsável', 'Prático', 'Persistente', 'Conservador', 'Estruturado'],
      correspondencias: {
        cristais: ['Ônix', 'Granada', 'Hematita', 'Quartzo Fumê', 'Obsidiana', 'Jet', 'Turmalina Preta'],
        ervas: ['Cipreste', 'Comfrei', 'Musgo', 'Pinheiro', 'Hera', 'Bétula', 'Carvalho'],
        cores: ['Preto', 'Marrom', 'Cinza', 'Verde Escuro'],
        incensos: ['Mirra', 'Patchouli', 'Vetiver', 'Cipreste'],
        metais: ['Chumbo', 'Prata'],
        numeros: [10, 19, 28, 37]
      },
      magia: {
        rituais: ['Disciplina', 'Estrutura', 'Ambição', 'Responsabilidade', 'Autoridade'],
        timing: 'Sábado, hora de Saturno, lua minguante, solstício de inverno',
        invocacao: 'Ó Saturno disciplinador, desperta em mim a determinação da cabra. Que tua estrutura fortaleça meus alicerces e tua paciência me guie ao topo.',
        mantra: 'OM SHANI NAMAHA - Eu sou disciplina, eu sou estrutura, eu sou a montanha que alcança o céu.',
        proposito: ['Desenvolver disciplina', 'Criar estruturas', 'Alcançar objetivos', 'Assumir responsabilidades']
      },
      anatomia: ['Joelhos', 'Ossos', 'Pele', 'Dentes', 'Articulações'],
      tarot: 'O Diabo',
      decanatos: {
        primeiro: 'Saturno em Capricórnio - Disciplina e estrutura',
        segundo: 'Touro em Capricórnio - Persistência material',
        terceiro: 'Virgem em Capricórnio - Perfeição prática'
      }
    },
    {
      id: 'aquario',
      nome: 'Aquário',
      simbolo: '♒',
      elemento: 'Ar',
      modalidade: 'Fixo',
      planeta: 'Urano/Saturno',
      periodo: '20 de Janeiro - 18 de Fevereiro',
      polaridade: 'Masculino',
      casa_natural: 11,
      caracteristicas: ['Inovador', 'Independente', 'Humanitário', 'Original', 'Rebelde', 'Visionário', 'Excêntrico'],
      correspondencias: {
        cristais: ['Ametista', 'Fluorita', 'Aquamarina', 'Cristal de Quartzo', 'Celestita', 'Angelita', 'Labradorita'],
        ervas: ['Lavanda', 'Eucalipto', 'Menta', 'Verbena', 'Erva-cidreira', 'Ginkgo', 'Valeriana'],
        cores: ['Azul Elétrico', 'Violeta', 'Prata', 'Turquesa'],
        incensos: ['Lavanda', 'Eucalipto', 'Sândalo', 'Olíbano'],
        metais: ['Urânio', 'Alumínio', 'Platina'],
        numeros: [11, 20, 29, 38]
      },
      magia: {
        rituais: ['Inovação', 'Liberdade', 'Humanitarismo', 'Visão futura', 'Originalidade'],
        timing: 'Sábado/Quarta-feira, hora de Urano, lua nova, inverno tardio',
        invocacao: 'Ó Urano revolucionário, desperta em mim a visão do aguadeiro. Que tua inovação liberte meu espírito e tua humanidade una todos os seres.',
        mantra: 'OM HREEM - Eu sou inovação, eu sou liberdade, eu sou o futuro da humanidade.',
        proposito: ['Inovar ideias', 'Promover liberdade', 'Servir humanidade', 'Criar o futuro']
      },
      anatomia: ['Tornozelos', 'Panturrilhas', 'Sistema circulatório', 'Sistema nervoso'],
      tarot: 'A Estrela',
      decanatos: {
        primeiro: 'Urano em Aquário - Inovação e revolução',
        segundo: 'Gêmeos em Aquário - Comunicação futurista',
        terceiro: 'Libra em Aquário - Harmonia social'
      }
    },
    {
      id: 'peixes',
      nome: 'Peixes',
      simbolo: '♓',
      elemento: 'Água',
      modalidade: 'Mutável',
      planeta: 'Netuno/Júpiter',
      periodo: '19 de Fevereiro - 20 de Março',
      polaridade: 'Feminino',
      casa_natural: 12,
      caracteristicas: ['Intuitivo', 'Compassivo', 'Artístico', 'Espiritual', 'Sonhador', 'Empático', 'Místico'],
      correspondencias: {
        cristais: ['Ametista', 'Aquamarina', 'Pedra da Lua', 'Fluorita', 'Labradorita', 'Charoíta', 'Sugilita'],
        ervas: ['Lótus', 'Jasmim', 'Eucalipto', 'Salgueiro', 'Íris', 'Violeta', 'Nenúfar'],
        cores: ['Azul Marinho', 'Verde Mar', 'Violeta', 'Prateado'],
        incensos: ['Lótus', 'Jasmim', 'Mirra', 'Sândalo'],
        metais: ['Platina', 'Estanho'],
        numeros: [12, 21, 30, 39]
      },
      magia: {
        rituais: ['Espiritualidade', 'Intuição', 'Compaixão', 'Sonhos', 'Cura emocional'],
        timing: 'Quinta-feira/Segunda-feira, hora de Netuno, lua cheia, final do inverno',
        invocacao: 'Ó Netuno místico, desperta em mim a compaixão dos peixes. Que tua intuição flua como águas sagradas e tua espiritualidade me conecte ao divino.',
        mantra: 'OM NAMAH SHIVAYA - Eu sou compaixão, eu sou intuição, eu sou a união com o todo.',
        proposito: ['Desenvolver espiritualidade', 'Aumentar intuição', 'Praticar compaixão', 'Interpretar sonhos']
      },
      anatomia: ['Pés', 'Sistema linfático', 'Glândula pineal', 'Sistema imunológico'],
      tarot: 'A Lua',
      decanatos: {
        primeiro: 'Netuno em Peixes - Espiritualidade e intuição',
        segundo: 'Câncer em Peixes - Proteção emocional',
        terceiro: 'Escorpião em Peixes - Transformação espiritual'
      }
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
            Magia Zodiacal Completa
          </h1>
          <div className="text-purple-300 text-sm">
            {filteredSigns.length} de 12 signos
          </div>
        </div>

        <p className="aurora-text-muted mb-6">
          Explore as correspondências mágicas completas, rituais detalhados e energias de todos os 12 signos zodiacais. 
          Cada signo inclui decanatos, correspondências expandidas e práticas rituais específicas.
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
                  <h3 className="aurora-title text-lg">{signo.nome}</h3>
                  <p className="text-purple-300 text-xs">{signo.periodo}</p>
                </div>
              </div>
              {getElementIcon(signo.elemento)}
            </div>
            
            <div className="space-y-1 mb-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-purple-400">Elemento:</span>
                <span className="text-purple-200">{signo.elemento}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-purple-400">Modalidade:</span>
                <span className="text-purple-200">{signo.modalidade}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-purple-400">Planeta:</span>
                <span className="text-purple-200">{signo.planeta}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-purple-400">Casa:</span>
                <span className="text-purple-200">{signo.casa_natural}ª</span>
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
              className="aurora-card max-w-6xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <span className="text-6xl">{selectedSign.simbolo}</span>
                  <div>
                    <h2 className="aurora-title text-3xl">{selectedSign.nome}</h2>
                    <p className="text-purple-300 text-lg">{selectedSign.periodo}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-sm bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {selectedSign.elemento} {selectedSign.modalidade}
                      </span>
                      <span className="text-sm bg-purple-700/30 px-2 py-1 rounded text-purple-300">
                        {selectedSign.planeta}
                      </span>
                      <span className="text-sm bg-purple-800/30 px-2 py-1 rounded text-purple-400">
                        {selectedSign.casa_natural}ª Casa
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedSign(null)}
                  className="text-purple-400 hover:text-purple-200 text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Características */}
              <div className="mb-6">
                <h3 className="aurora-title text-lg mb-3">Características Principais</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedSign.caracteristicas.map((caracteristica, index) => (
                    <span key={index} className="bg-purple-600/30 px-3 py-1 rounded text-purple-200">
                      {caracteristica}
                    </span>
                  ))}
                </div>
              </div>

              {/* Correspondências Mágicas Expandidas */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">💎 Cristais</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedSign.correspondencias.cristais.map((cristal, index) => (
                      <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {cristal}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🌿 Ervas</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedSign.correspondencias.ervas.map((erva, index) => (
                      <span key={index} className="text-xs bg-green-600/30 px-2 py-1 rounded text-green-200">
                        {erva}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🎨 Cores</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedSign.correspondencias.cores.map((cor, index) => (
                      <span key={index} className="text-xs bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                        {cor}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🔥 Incensos</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedSign.correspondencias.incensos.map((incenso, index) => (
                      <span key={index} className="text-xs bg-orange-600/30 px-2 py-1 rounded text-orange-200">
                        {incenso}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">⚡ Metais</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedSign.correspondencias.metais.map((metal, index) => (
                      <span key={index} className="text-xs bg-gray-600/30 px-2 py-1 rounded text-gray-200">
                        {metal}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🔢 Números</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedSign.correspondencias.numeros.map((numero, index) => (
                      <span key={index} className="text-xs bg-indigo-600/30 px-2 py-1 rounded text-indigo-200">
                        {numero}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Magia e Rituais Expandidos */}
              <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-6 mb-6">
                <h3 className="text-blue-300 font-medium mb-4 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Magia e Rituais Completos
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      <h4 className="text-blue-200 font-medium mb-2">Propósitos Mágicos</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedSign.magia.proposito.map((proposito, index) => (
                          <span key={index} className="text-xs bg-cyan-600/30 px-2 py-1 rounded text-cyan-200">
                            {proposito}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-blue-200 font-medium mb-2">Timing Ideal</h4>
                      <p className="text-blue-100 text-sm">{selectedSign.magia.timing}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-blue-200 font-medium mb-2">Invocação Completa</h4>
                      <p className="text-blue-100 text-sm italic bg-blue-900/20 p-3 rounded">
                        "{selectedSign.magia.invocacao}"
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="text-blue-200 font-medium mb-2">Mantra Sagrado</h4>
                      <p className="text-blue-100 text-sm font-medium bg-blue-900/20 p-3 rounded">
                        "{selectedSign.magia.mantra}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Informações Astrológicas Avançadas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🏠 Informações Astrológicas</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-purple-400">Polaridade:</span>
                      <span className="text-purple-200">{selectedSign.polaridade}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Casa Natural:</span>
                      <span className="text-purple-200">{selectedSign.casa_natural}ª Casa</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-400">Arcano do Tarot:</span>
                      <span className="text-purple-200">{selectedSign.tarot}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🩺 Anatomia Regida</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSign.anatomia.map((parte, index) => (
                      <span key={index} className="text-xs bg-red-600/30 px-2 py-1 rounded text-red-200">
                        {parte}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decanatos */}
              <div className="bg-yellow-800/20 border border-yellow-600/30 rounded-lg p-6">
                <h3 className="text-yellow-300 font-medium mb-4 flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  Decanatos (Faces)
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-yellow-900/20 p-4 rounded">
                    <h4 className="text-yellow-200 font-medium mb-2">1º Decanato (0°-10°)</h4>
                    <p className="text-yellow-100 text-sm">{selectedSign.decanatos.primeiro}</p>
                  </div>
                  
                  <div className="bg-yellow-900/20 p-4 rounded">
                    <h4 className="text-yellow-200 font-medium mb-2">2º Decanato (10°-20°)</h4>
                    <p className="text-yellow-100 text-sm">{selectedSign.decanatos.segundo}</p>
                  </div>
                  
                  <div className="bg-yellow-900/20 p-4 rounded">
                    <h4 className="text-yellow-200 font-medium mb-2">3º Decanato (20°-30°)</h4>
                    <p className="text-yellow-100 text-sm">{selectedSign.decanatos.terceiro}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ZodiacalCompleto;
