import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Star, Compass, Zap, Eye, Crown, Settings, Info } from 'lucide-react';

interface ParteArabe {
  id: string;
  nome: string;
  nome_arabe?: string;
  nome_alternativo?: string;
  formula_diurna: string;
  formula_noturna: string;
  significado: string;
  areas_influencia: string[];
  interpretacao_geral: string;
  interpretacao_nos_signos: { [signo: string]: string };
  interpretacao_nas_casas: { [casa: string]: string };
  aspectos_importantes: string[];
  correspondencias: {
    planeta_regente?: string;
    elemento?: string;
    qualidade?: string;
    cores: string[];
    cristais: string[];
    ervas: string[];
  };
  rituais_recomendados: string[];
  timing_favoravel: string[];
  historia_tradicional: string;
  uso_moderno: string;
  categoria: 'essencial' | 'importante' | 'especializada' | 'rara';
  dificuldade_interpretacao: 'basica' | 'intermediaria' | 'avancada';
}

interface CalculoParteArabe {
  parte: ParteArabe;
  posicao_calculada: {
    signo: string;
    graus: number;
    minutos: number;
    casa?: number;
  };
  formula_usada: 'diurna' | 'noturna';
  aspectos_formados: string[];
}

const PartesArabes: React.FC = () => {
  const [parteSelecionada, setParteSelecionada] = useState<ParteArabe | null>(null);
  const [calculoSelecionado, setCalculoSelecionado] = useState<CalculoParteArabe | null>(null);
  const [filtroCategoria, setFiltroCategoria] = useState<string>('todas');
  const [filtroDificuldade, setFiltroDificuldade] = useState<string>('todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [mostrarCalculos, setMostrarCalculos] = useState(true);
  const [dadosNascimento, setDadosNascimento] = useState({
    sol: { signo: 'Leão', graus: 15 },
    lua: { signo: 'Câncer', graus: 22 },
    ascendente: { signo: 'Virgem', graus: 8 },
    nascimento_diurno: true
  });

  // Base de dados das Partes Árabes mais importantes
  const partesArabes: ParteArabe[] = [
    {
      id: 'fortuna',
      nome: 'Parte da Fortuna',
      nome_arabe: 'Sahm al-Sa\'ada',
      nome_alternativo: 'Pars Fortunae',
      formula_diurna: 'Ascendente + Lua - Sol',
      formula_noturna: 'Ascendente + Sol - Lua',
      significado: 'Representa a sorte material, prosperidade e bem-estar físico',
      areas_influencia: [
        'Prosperidade material',
        'Sorte e oportunidades',
        'Bem-estar físico',
        'Recursos naturais',
        'Timing favorável',
        'Manifestação material'
      ],
      interpretacao_geral: 'A Parte da Fortuna indica onde e como a pessoa pode encontrar sorte material e prosperidade. Representa o ponto de maior harmonia entre a personalidade consciente (Sol), as necessidades emocionais (Lua) e a forma de se apresentar ao mundo (Ascendente).',
      interpretacao_nos_signos: {
        'Áries': 'Fortuna através de iniciativa, liderança e ação pioneira',
        'Touro': 'Prosperidade através de estabilidade, recursos naturais e persistência',
        'Gêmeos': 'Sorte através de comunicação, versatilidade e conexões',
        'Câncer': 'Fortuna através de cuidado, intuição e conexões familiares',
        'Leão': 'Prosperidade através de criatividade, liderança e expressão pessoal',
        'Virgem': 'Sorte através de serviço, análise e atenção aos detalhes',
        'Libra': 'Fortuna através de parcerias, diplomacia e senso estético',
        'Escorpião': 'Prosperidade através de transformação, recursos ocultos e intensidade',
        'Sagitário': 'Sorte através de expansão, filosofia e aventuras',
        'Capricórnio': 'Fortuna através de disciplina, estrutura e ambição',
        'Aquário': 'Prosperidade através de inovação, grupos e ideais humanitários',
        'Peixes': 'Sorte através de intuição, compaixão e conexão espiritual'
      },
      interpretacao_nas_casas: {
        '1': 'Fortuna através da personalidade e aparência física',
        '2': 'Prosperidade através de recursos pessoais e talentos naturais',
        '3': 'Sorte através de comunicação, irmãos e ambiente local',
        '4': 'Fortuna através da família, lar e raízes',
        '5': 'Prosperidade através de criatividade, filhos e expressão pessoal',
        '6': 'Sorte através de trabalho, saúde e serviço',
        '7': 'Fortuna através de parcerias e relacionamentos',
        '8': 'Prosperidade através de recursos compartilhados e transformação',
        '9': 'Sorte através de educação superior, viagens e filosofia',
        '10': 'Fortuna através da carreira e reputação pública',
        '11': 'Prosperidade através de amizades, grupos e esperanças',
        '12': 'Sorte através de espiritualidade e serviço desinteressado'
      },
      aspectos_importantes: [
        'Conjunções com planetas pessoais intensificam a sorte',
        'Aspectos harmoniosos facilitam a manifestação',
        'Aspectos tensos requerem mais esforço para ativar',
        'Trânsitos sobre este ponto trazem oportunidades'
      ],
      correspondencias: {
        planeta_regente: 'Lua',
        elemento: 'Variável',
        qualidade: 'Variável',
        cores: ['Dourado', 'Verde', 'Prata'],
        cristais: ['Citrino', 'Pirita', 'Aventurina verde', 'Jade'],
        ervas: ['Trevo', 'Canela', 'Manjericão', 'Hortelã']
      },
      rituais_recomendados: [
        'Rituais de prosperidade',
        'Manifestação de abundância',
        'Ativação de sorte',
        'Timing para novos empreendimentos',
        'Trabalho com ciclos lunares'
      ],
      timing_favoravel: [
        'Lua Nova',
        'Lua Cheia',
        'Trânsitos harmoniosos sobre a Parte',
        'Quando a Lua aspecta a Parte',
        'Horários planetários da Lua'
      ],
      historia_tradicional: 'A Parte da Fortuna é a mais antiga e importante das Partes Árabes, mencionada por Ptolomeu e amplamente usada na astrologia helenística. Representa a síntese da tríade luminares-ascendente.',
      uso_moderno: 'Usada para identificar áreas de sorte natural, timing para empreendimentos materiais e pontos de manifestação. Especialmente útil em astrologia eletiva e mundana.',
      categoria: 'essencial',
      dificuldade_interpretacao: 'basica'
    },
    {
      id: 'espirito',
      nome: 'Parte do Espírito',
      nome_arabe: 'Sahm al-Ruh',
      nome_alternativo: 'Pars Spiritus',
      formula_diurna: 'Ascendente + Sol - Lua',
      formula_noturna: 'Ascendente + Lua - Sol',
      significado: 'Representa a vida espiritual, propósito superior e desenvolvimento da consciência',
      areas_influencia: [
        'Desenvolvimento espiritual',
        'Propósito de vida',
        'Consciência superior',
        'Inspiração divina',
        'Crescimento interior',
        'Conexão com o sagrado'
      ],
      interpretacao_geral: 'A Parte do Espírito complementa a Parte da Fortuna, focando no desenvolvimento espiritual e propósito superior. Indica onde a pessoa pode encontrar significado espiritual e como desenvolver sua consciência.',
      interpretacao_nos_signos: {
        'Áries': 'Espiritualidade através de ação pioneira e liderança espiritual',
        'Touro': 'Desenvolvimento através de conexão com a natureza e estabilidade interior',
        'Gêmeos': 'Crescimento através de conhecimento, comunicação e versatilidade mental',
        'Câncer': 'Espiritualidade através de intuição, cuidado e conexão emocional',
        'Leão': 'Desenvolvimento através de criatividade, expressão e liderança inspirada',
        'Virgem': 'Crescimento através de serviço, purificação e atenção aos detalhes',
        'Libra': 'Espiritualidade através de harmonia, beleza e relacionamentos equilibrados',
        'Escorpião': 'Desenvolvimento através de transformação profunda e mistérios ocultos',
        'Sagitário': 'Crescimento através de filosofia, expansão e busca da verdade',
        'Capricórnio': 'Espiritualidade através de disciplina, estrutura e responsabilidade',
        'Aquário': 'Desenvolvimento através de inovação, grupos e ideais humanitários',
        'Peixes': 'Crescimento através de compaixão, intuição e conexão universal'
      },
      interpretacao_nas_casas: {
        '1': 'Desenvolvimento espiritual através da personalidade e autoapresentação',
        '2': 'Crescimento através de valores pessoais e recursos internos',
        '3': 'Espiritualidade através de comunicação e conexões locais',
        '4': 'Desenvolvimento através de raízes familiares e lar espiritual',
        '5': 'Crescimento através de criatividade e expressão autêntica',
        '6': 'Espiritualidade através de serviço e cuidado com a saúde',
        '7': 'Desenvolvimento através de relacionamentos e parcerias espirituais',
        '8': 'Crescimento através de transformação e recursos ocultos',
        '9': 'Espiritualidade através de filosofia, viagens e educação superior',
        '10': 'Desenvolvimento através de carreira e contribuição pública',
        '11': 'Crescimento através de amizades e grupos espirituais',
        '12': 'Espiritualidade através de serviço desinteressado e transcendência'
      },
      aspectos_importantes: [
        'Aspectos com planetas espirituais (Netuno, Júpiter) intensificam',
        'Conjunções com o MC elevam o propósito público',
        'Aspectos com o Nodo Norte indicam direção evolutiva',
        'Trânsitos ativam períodos de crescimento espiritual'
      ],
      correspondencias: {
        planeta_regente: 'Sol',
        elemento: 'Fogo',
        qualidade: 'Variável',
        cores: ['Dourado', 'Branco', 'Violeta'],
        cristais: ['Quartzo claro', 'Ametista', 'Selenita', 'Citrino'],
        ervas: ['Olíbano', 'Mirra', 'Sálvia branca', 'Cedro']
      },
      rituais_recomendados: [
        'Meditação e contemplação',
        'Rituais de elevação espiritual',
        'Conexão com guias espirituais',
        'Desenvolvimento de intuição',
        'Práticas de purificação'
      ],
      timing_favoravel: [
        'Solstícios e Equinócios',
        'Lua Nova em signos de fogo',
        'Trânsitos do Sol sobre a Parte',
        'Horários planetários do Sol',
        'Festivais espirituais'
      ],
      historia_tradicional: 'A Parte do Espírito é mencionada nos textos árabes medievais como complemento à Parte da Fortuna, representando o aspecto espiritual da existência humana.',
      uso_moderno: 'Usada para identificar o caminho de desenvolvimento espiritual, momentos de inspiração e áreas onde a pessoa pode contribuir espiritualmente para o mundo.',
      categoria: 'essencial',
      dificuldade_interpretacao: 'intermediaria'
    },
    {
      id: 'amor',
      nome: 'Parte do Amor',
      nome_arabe: 'Sahm al-Hubb',
      nome_alternativo: 'Pars Amoris',
      formula_diurna: 'Ascendente + Vênus - Sol',
      formula_noturna: 'Ascendente + Vênus - Lua',
      significado: 'Representa a capacidade de amar, relacionamentos românticos e atração',
      areas_influencia: [
        'Relacionamentos românticos',
        'Capacidade de amar',
        'Atração e magnetismo',
        'Harmonia nos relacionamentos',
        'Expressão do amor',
        'Compatibilidade afetiva'
      ],
      interpretacao_geral: 'A Parte do Amor indica como a pessoa expressa e recebe amor, onde pode encontrar relacionamentos harmoniosos e qual é seu estilo romântico natural.',
      interpretacao_nos_signos: {
        'Áries': 'Amor apaixonado, direto e pioneiro',
        'Touro': 'Amor sensual, estável e duradouro',
        'Gêmeos': 'Amor intelectual, comunicativo e versátil',
        'Câncer': 'Amor nutritivo, protetor e emocional',
        'Leão': 'Amor dramático, generoso e criativo',
        'Virgem': 'Amor dedicado, prático e atencioso',
        'Libra': 'Amor harmonioso, equilibrado e estético',
        'Escorpião': 'Amor intenso, transformador e profundo',
        'Sagitário': 'Amor aventureiro, filosófico e expansivo',
        'Capricórnio': 'Amor responsável, duradouro e estruturado',
        'Aquário': 'Amor único, independente e humanitário',
        'Peixes': 'Amor compassivo, intuitivo e transcendente'
      },
      interpretacao_nas_casas: {
        '1': 'Amor através da personalidade e aparência',
        '2': 'Relacionamentos baseados em valores compartilhados',
        '3': 'Amor através de comunicação e conexões locais',
        '4': 'Relacionamentos familiares e domésticos',
        '5': 'Romance, criatividade e expressão do amor',
        '6': 'Amor através de serviço e cuidado mútuo',
        '7': 'Parcerias românticas e casamento',
        '8': 'Amor transformador e intimidade profunda',
        '9': 'Relacionamentos internacionais e filosóficos',
        '10': 'Amor público e relacionamentos de status',
        '11': 'Amor através de amizades e grupos',
        '12': 'Amor espiritual e sacrificial'
      },
      aspectos_importantes: [
        'Aspectos com Vênus intensificam a capacidade amorosa',
        'Conjunções com planetas pessoais personalizam o amor',
        'Aspectos com Marte indicam paixão e atração física',
        'Trânsitos ativam períodos românticos importantes'
      ],
      correspondencias: {
        planeta_regente: 'Vênus',
        elemento: 'Água/Ar',
        qualidade: 'Cardinal/Fixa',
        cores: ['Rosa', 'Verde', 'Azul claro'],
        cristais: ['Quartzo rosa', 'Esmeralda', 'Turmalina rosa', 'Jade'],
        ervas: ['Rosa', 'Jasmim', 'Lavanda', 'Hibisco']
      },
      rituais_recomendados: [
        'Rituais de atração amorosa',
        'Harmonização de relacionamentos',
        'Abertura do coração',
        'Cura de mágoas amorosas',
        'Fortalecimento de vínculos'
      ],
      timing_favoravel: [
        'Sextas-feiras',
        'Lua em Libra ou Touro',
        'Trânsitos de Vênus',
        'Horários planetários de Vênus',
        'Festivais de amor'
      ],
      historia_tradicional: 'Mencionada nos textos árabes medievais como indicador de relacionamentos e capacidade amorosa, baseada na posição de Vênus em relação aos luminares.',
      uso_moderno: 'Usada em astrologia de relacionamentos para identificar padrões amorosos, compatibilidade e timing para relacionamentos românticos.',
      categoria: 'importante',
      dificuldade_interpretacao: 'basica'
    },
    {
      id: 'casamento',
      nome: 'Parte do Casamento',
      nome_arabe: 'Sahm al-Zawaj',
      nome_alternativo: 'Pars Matrimonii',
      formula_diurna: 'Ascendente + Descendente - Vênus',
      formula_noturna: 'Ascendente + Vênus - Descendente',
      significado: 'Representa o casamento, parcerias duradouras e compromissos sérios',
      areas_influencia: [
        'Casamento e união',
        'Parcerias duradouras',
        'Compromissos sérios',
        'Contratos relacionais',
        'Estabilidade conjugal',
        'Harmonia matrimonial'
      ],
      interpretacao_geral: 'A Parte do Casamento indica o tipo de parceiro ideal, as circunstâncias do casamento e como manter relacionamentos duradouros.',
      interpretacao_nos_signos: {
        'Áries': 'Casamento com parceiro independente e pioneiro',
        'Touro': 'União estável, duradoura e baseada em segurança',
        'Gêmeos': 'Casamento baseado em comunicação e versatilidade',
        'Câncer': 'União familiar, nutritiva e emocionalmente segura',
        'Leão': 'Casamento dramático, criativo e orgulhoso',
        'Virgem': 'União prática, dedicada e baseada em serviço mútuo',
        'Libra': 'Casamento harmonioso, equilibrado e esteticamente belo',
        'Escorpião': 'União intensa, transformadora e profundamente íntima',
        'Sagitário': 'Casamento aventureiro, filosófico e expansivo',
        'Capricórnio': 'União responsável, estruturada e duradoura',
        'Aquário': 'Casamento único, independente e baseado em amizade',
        'Peixes': 'União compassiva, intuitiva e espiritualmente conectada'
      },
      interpretacao_nas_casas: {
        '1': 'Casamento que define a identidade pessoal',
        '2': 'União baseada em valores e recursos compartilhados',
        '3': 'Casamento com comunicação e conexões locais',
        '4': 'União centrada no lar e família',
        '5': 'Casamento criativo e expressivo',
        '6': 'União baseada em serviço e cuidado mútuo',
        '7': 'Casamento tradicional e parcerias equilibradas',
        '8': 'União transformadora com recursos compartilhados',
        '9': 'Casamento internacional ou filosófico',
        '10': 'União que afeta a reputação e carreira',
        '11': 'Casamento através de amizades e grupos',
        '12': 'União espiritual ou sacrificial'
      },
      aspectos_importantes: [
        'Aspectos com o regente da 7ª casa são cruciais',
        'Conjunções com Juno intensificam o compromisso',
        'Aspectos com Saturno indicam estabilidade ou restrições',
        'Trânsitos ativam períodos importantes para o casamento'
      ],
      correspondencias: {
        planeta_regente: 'Vênus/Juno',
        elemento: 'Ar',
        qualidade: 'Cardinal',
        cores: ['Branco', 'Rosa', 'Dourado'],
        cristais: ['Diamante', 'Pérola', 'Quartzo rosa', 'Moonstone'],
        ervas: ['Mirto', 'Rosa branca', 'Jasmim', 'Íris']
      },
      rituais_recomendados: [
        'Rituais de união e compromisso',
        'Bênçãos matrimoniais',
        'Harmonização de parcerias',
        'Renovação de votos',
        'Proteção do casamento'
      ],
      timing_favoravel: [
        'Lua Cheia em Libra',
        'Trânsitos harmoniosos de Vênus',
        'Aspectos Júpiter-Vênus',
        'Sextas-feiras',
        'Festivais de união'
      ],
      historia_tradicional: 'Desenvolvida pelos astrólogos árabes medievais para questões específicas sobre casamento e parcerias duradouras, complementando a Parte do Amor.',
      uso_moderno: 'Usada em astrologia de relacionamentos para timing de casamento, compatibilidade matrimonial e análise de parcerias duradouras.',
      categoria: 'importante',
      dificuldade_interpretacao: 'intermediaria'
    },
    {
      id: 'profissao',
      nome: 'Parte da Profissão',
      nome_arabe: 'Sahm al-Hirfa',
      nome_alternativo: 'Pars Professionis',
      formula_diurna: 'Ascendente + Saturno - Sol',
      formula_noturna: 'Ascendente + Sol - Saturno',
      significado: 'Representa a vocação profissional, carreira ideal e realização no trabalho',
      areas_influencia: [
        'Vocação profissional',
        'Carreira ideal',
        'Realização no trabalho',
        'Status profissional',
        'Autoridade e responsabilidade',
        'Contribuição social'
      ],
      interpretacao_geral: 'A Parte da Profissão indica a área profissional onde a pessoa pode encontrar maior realização e sucesso, bem como o tipo de autoridade que pode exercer.',
      interpretacao_nos_signos: {
        'Áries': 'Profissões de liderança, pioneirismo e ação',
        'Touro': 'Carreiras estáveis, relacionadas à terra e recursos',
        'Gêmeos': 'Profissões comunicativas, educativas e versáteis',
        'Câncer': 'Carreiras de cuidado, nutrição e proteção',
        'Leão': 'Profissões criativas, de liderança e expressão',
        'Virgem': 'Carreiras de serviço, análise e precisão',
        'Libra': 'Profissões diplomáticas, artísticas e de relacionamento',
        'Escorpião': 'Carreiras transformadoras, investigativas e profundas',
        'Sagitário': 'Profissões educativas, filosóficas e expansivas',
        'Capricórnio': 'Carreiras estruturadas, de autoridade e responsabilidade',
        'Aquário': 'Profissões inovadoras, humanitárias e tecnológicas',
        'Peixes': 'Carreiras compassivas, artísticas e espirituais'
      },
      interpretacao_nas_casas: {
        '1': 'Profissão que define a identidade pessoal',
        '2': 'Carreira baseada em talentos e recursos naturais',
        '3': 'Profissão comunicativa e de conexões locais',
        '4': 'Carreira relacionada ao lar, família ou raízes',
        '5': 'Profissão criativa e de expressão pessoal',
        '6': 'Carreira de serviço, saúde e trabalho detalhado',
        '7': 'Profissão em parceria ou relacionada ao público',
        '8': 'Carreira transformadora ou com recursos compartilhados',
        '9': 'Profissão educativa, internacional ou filosófica',
        '10': 'Carreira pública, de autoridade e reconhecimento',
        '11': 'Profissão em grupos, organizações ou causas',
        '12': 'Carreira de serviço espiritual ou nos bastidores'
      },
      aspectos_importantes: [
        'Aspectos com o MC indicam realização pública',
        'Conjunções com Saturno enfatizam responsabilidade',
        'Aspectos com planetas na 10ª casa são significativos',
        'Trânsitos ativam mudanças profissionais importantes'
      ],
      correspondencias: {
        planeta_regente: 'Saturno',
        elemento: 'Terra',
        qualidade: 'Cardinal',
        cores: ['Marrom', 'Preto', 'Cinza'],
        cristais: ['Ônix', 'Hematita', 'Quartzo fumê', 'Granada'],
        ervas: ['Cipreste', 'Comfrei', 'Patchouli', 'Vetiver']
      },
      rituais_recomendados: [
        'Rituais de sucesso profissional',
        'Desenvolvimento de autoridade',
        'Manifestação de carreira',
        'Proteção no trabalho',
        'Reconhecimento profissional'
      ],
      timing_favoravel: [
        'Sábados',
        'Lua em Capricórnio',
        'Trânsitos de Saturno',
        'Horários planetários de Saturno',
        'Início de projetos sérios'
      ],
      historia_tradicional: 'Desenvolvida para questões vocacionais e profissionais, baseada na relação entre o Sol (identidade) e Saturno (estrutura e responsabilidade).',
      uso_moderno: 'Usada em astrologia vocacional para identificar a carreira ideal, timing para mudanças profissionais e desenvolvimento de autoridade.',
      categoria: 'importante',
      dificuldade_interpretacao: 'intermediaria'
    },
    {
      id: 'morte',
      nome: 'Parte da Morte',
      nome_arabe: 'Sahm al-Mawt',
      nome_alternativo: 'Pars Mortis',
      formula_diurna: 'Ascendente + 8ª Casa - Lua',
      formula_noturna: 'Ascendente + Lua - 8ª Casa',
      significado: 'Representa transformações profundas, finais e renascimentos',
      areas_influencia: [
        'Transformações profundas',
        'Finais e recomeços',
        'Renascimento espiritual',
        'Crises transformadoras',
        'Legado e herança',
        'Mistérios da vida'
      ],
      interpretacao_geral: 'A Parte da Morte não indica morte física, mas sim transformações profundas, finais de ciclos e renascimentos espirituais. Mostra como a pessoa lida com mudanças radicais.',
      interpretacao_nos_signos: {
        'Áries': 'Transformações através de ação pioneira e coragem',
        'Touro': 'Mudanças lentas mas profundas, resistência inicial',
        'Gêmeos': 'Transformações através de conhecimento e comunicação',
        'Câncer': 'Mudanças emocionais profundas, transformação familiar',
        'Leão': 'Transformações dramáticas, renascimento criativo',
        'Virgem': 'Mudanças através de análise, purificação e serviço',
        'Libra': 'Transformações através de relacionamentos e equilíbrio',
        'Escorpião': 'Transformações intensas, morte e renascimento completo',
        'Sagitário': 'Mudanças através de expansão filosófica e viagens',
        'Capricórnio': 'Transformações estruturais, mudanças de autoridade',
        'Aquário': 'Mudanças revolucionárias, transformação coletiva',
        'Peixes': 'Transformações espirituais, dissolução e renascimento'
      },
      interpretacao_nas_casas: {
        '1': 'Transformações da identidade e personalidade',
        '2': 'Mudanças nos valores e recursos pessoais',
        '3': 'Transformações na comunicação e ambiente local',
        '4': 'Mudanças familiares e no lar',
        '5': 'Transformações criativas e na expressão pessoal',
        '6': 'Mudanças no trabalho e na saúde',
        '7': 'Transformações nos relacionamentos e parcerias',
        '8': 'Transformações profundas, crises e renascimento',
        '9': 'Mudanças filosóficas e espirituais',
        '10': 'Transformações na carreira e reputação',
        '11': 'Mudanças nos grupos e esperanças',
        '12': 'Transformações espirituais e transcendentais'
      },
      aspectos_importantes: [
        'Aspectos com Plutão intensificam as transformações',
        'Conjunções com planetas pessoais personalizam as mudanças',
        'Aspectos com a 8ª casa são especialmente significativos',
        'Trânsitos ativam períodos de transformação intensa'
      ],
      correspondencias: {
        planeta_regente: 'Plutão/Marte',
        elemento: 'Água',
        qualidade: 'Fixa',
        cores: ['Preto', 'Vermelho escuro', 'Púrpura'],
        cristais: ['Obsidiana', 'Hematita', 'Granada', 'Turmalina preta'],
        ervas: ['Cipreste', 'Teixo', 'Artemísia', 'Mirra']
      },
      rituais_recomendados: [
        'Rituais de transformação',
        'Liberação do passado',
        'Renascimento espiritual',
        'Trabalho com sombras',
        'Honrar ancestrais'
      ],
      timing_favoravel: [
        'Lua Nova em Escorpião',
        'Samhain/Halloween',
        'Trânsitos de Plutão',
        'Eclipses',
        'Períodos de crise'
      ],
      historia_tradicional: 'Uma das Partes mais antigas, usada para compreender transformações e mudanças profundas na vida, não necessariamente relacionada à morte física.',
      uso_moderno: 'Usada em astrologia psicológica para compreender padrões de transformação, crises evolutivas e processos de renascimento pessoal.',
      categoria: 'especializada',
      dificuldade_interpretacao: 'avancada'
    }
  ];

  // Simular cálculo das Partes Árabes
  const calcularPartesArabes = (): CalculoParteArabe[] => {
    return partesArabes.map(parte => {
      // Simulação de cálculo - em produção usaria efemérides reais
      const grausAleatorios = Math.floor(Math.random() * 30);
      const minutosAleatorios = Math.floor(Math.random() * 60);
      const signos = ['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'];
      const signoAleatorio = signos[Math.floor(Math.random() * signos.length)];
      const casaAleatoria = Math.floor(Math.random() * 12) + 1;
      
      return {
        parte,
        posicao_calculada: {
          signo: signoAleatorio,
          graus: grausAleatorios,
          minutos: minutosAleatorios,
          casa: casaAleatoria
        },
        formula_usada: dadosNascimento.nascimento_diurno ? 'diurna' : 'noturna',
        aspectos_formados: ['Conjunção com Vênus', 'Trígono com Júpiter'] // Simulado
      };
    });
  };

  const [calculosAtuais, setCalculosAtuais] = useState<CalculoParteArabe[]>([]);

  useEffect(() => {
    setCalculosAtuais(calcularPartesArabes());
  }, [dadosNascimento]);

  // Filtrar partes
  const partesFiltradas = partesArabes.filter(parte => {
    const matchesSearch = parte.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (parte.nome_arabe && parte.nome_arabe.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         parte.significado.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategoria = filtroCategoria === 'todas' || parte.categoria === filtroCategoria;
    const matchesDificuldade = filtroDificuldade === 'todas' || parte.dificuldade_interpretacao === filtroDificuldade;
    
    return matchesSearch && matchesCategoria && matchesDificuldade;
  });

  const getCategoriaColor = (categoria: string): string => {
    switch (categoria) {
      case 'essencial': return 'from-yellow-600/20 to-orange-600/20 border-yellow-500/30';
      case 'importante': return 'from-blue-600/20 to-purple-600/20 border-blue-500/30';
      case 'especializada': return 'from-green-600/20 to-teal-600/20 border-green-500/30';
      case 'rara': return 'from-red-600/20 to-pink-600/20 border-red-500/30';
      default: return 'from-purple-600/20 to-pink-600/20 border-purple-500/30';
    }
  };

  const getDificuldadeIcon = (dificuldade: string) => {
    switch (dificuldade) {
      case 'basica': return <Eye className="w-4 h-4 text-green-400" />;
      case 'intermediaria': return <Compass className="w-4 h-4 text-yellow-400" />;
      case 'avancada': return <Crown className="w-4 h-4 text-red-400" />;
      default: return <Star className="w-4 h-4 text-purple-400" />;
    }
  };

  const formatarPosicao = (posicao: { signo: string; graus: number; minutos: number }): string => {
    return `${posicao.signo} ${posicao.graus}°${posicao.minutos.toString().padStart(2, '0')}'`;
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Cabeçalho */}
      <div className="aurora-card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="aurora-title text-3xl flex items-center">
            <Calculator className="w-8 h-8 mr-3" />
            Partes Árabes
          </h1>
          <div className="text-purple-300 text-sm">
            {partesFiltradas.length} partes disponíveis
          </div>
        </div>

        <p className="aurora-text-muted mb-6">
          As Partes Árabes são pontos calculados que revelam aspectos específicos da vida através de 
          fórmulas matemáticas baseadas nas posições planetárias. Cada parte oferece insights únicos 
          sobre diferentes áreas da experiência humana.
        </p>

        {/* Configuração de Dados de Nascimento */}
        <div className="bg-purple-800/20 rounded-lg p-4 mb-6">
          <h3 className="text-purple-300 font-medium mb-4 flex items-center">
            <Settings className="w-5 h-5 mr-2" />
            Dados de Nascimento (Simulados)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-purple-200 text-sm mb-2">Sol</label>
              <select
                value={dadosNascimento.sol.signo}
                onChange={(e) => setDadosNascimento({
                  ...dadosNascimento,
                  sol: { ...dadosNascimento.sol, signo: e.target.value }
                })}
                className="w-full px-3 py-2 bg-purple-900/30 border border-purple-700/50 rounded text-purple-200"
              >
                {['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'].map(signo => (
                  <option key={signo} value={signo}>{signo}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-purple-200 text-sm mb-2">Lua</label>
              <select
                value={dadosNascimento.lua.signo}
                onChange={(e) => setDadosNascimento({
                  ...dadosNascimento,
                  lua: { ...dadosNascimento.lua, signo: e.target.value }
                })}
                className="w-full px-3 py-2 bg-purple-900/30 border border-purple-700/50 rounded text-purple-200"
              >
                {['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'].map(signo => (
                  <option key={signo} value={signo}>{signo}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-purple-200 text-sm mb-2">Ascendente</label>
              <select
                value={dadosNascimento.ascendente.signo}
                onChange={(e) => setDadosNascimento({
                  ...dadosNascimento,
                  ascendente: { ...dadosNascimento.ascendente, signo: e.target.value }
                })}
                className="w-full px-3 py-2 bg-purple-900/30 border border-purple-700/50 rounded text-purple-200"
              >
                {['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'].map(signo => (
                  <option key={signo} value={signo}>{signo}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-purple-200 text-sm mb-2">Tipo de Nascimento</label>
              <select
                value={dadosNascimento.nascimento_diurno ? 'diurno' : 'noturno'}
                onChange={(e) => setDadosNascimento({
                  ...dadosNascimento,
                  nascimento_diurno: e.target.value === 'diurno'
                })}
                className="w-full px-3 py-2 bg-purple-900/30 border border-purple-700/50 rounded text-purple-200"
              >
                <option value="diurno">Diurno (Sol acima do horizonte)</option>
                <option value="noturno">Noturno (Sol abaixo do horizonte)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <input
            type="text"
            placeholder="Buscar partes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 placeholder-purple-400 focus:outline-none focus:border-purple-500"
          />
          
          <select
            value={filtroCategoria}
            onChange={(e) => setFiltroCategoria(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            <option value="todas">Todas as Categorias</option>
            <option value="essencial">Essenciais</option>
            <option value="importante">Importantes</option>
            <option value="especializada">Especializadas</option>
            <option value="rara">Raras</option>
          </select>
          
          <select
            value={filtroDificuldade}
            onChange={(e) => setFiltroDificuldade(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            <option value="todas">Todas as Dificuldades</option>
            <option value="basica">Básica</option>
            <option value="intermediaria">Intermediária</option>
            <option value="avancada">Avançada</option>
          </select>

          <label className="flex items-center space-x-2 text-purple-200">
            <input
              type="checkbox"
              checked={mostrarCalculos}
              onChange={(e) => setMostrarCalculos(e.target.checked)}
              className="rounded border-purple-700 bg-purple-900/30"
            />
            <span>Mostrar cálculos</span>
          </label>
        </div>
      </div>

      {/* Cálculos das Partes */}
      {mostrarCalculos && (
        <div className="aurora-card mb-6">
          <h2 className="aurora-title text-xl mb-4 flex items-center">
            <Calculator className="w-6 h-6 mr-2" />
            Partes Calculadas
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {calculosAtuais.filter(calculo => 
              partesFiltradas.some(parte => parte.id === calculo.parte.id)
            ).map((calculo) => (
              <motion.div
                key={calculo.parte.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: calculosAtuais.indexOf(calculo) * 0.05 }}
                className={`bg-gradient-to-br ${getCategoriaColor(calculo.parte.categoria)} backdrop-blur-sm border rounded-lg p-4 cursor-pointer hover:scale-105 transition-all duration-300`}
                onClick={() => setCalculoSelecionado(calculo)}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-purple-100 text-sm">{calculo.parte.nome}</h3>
                  <div className="text-purple-300">{getDificuldadeIcon(calculo.parte.dificuldade_interpretacao)}</div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-purple-400">Posição:</span>
                    <span className="text-purple-200">{formatarPosicao(calculo.posicao_calculada)}</span>
                  </div>
                  {calculo.posicao_calculada.casa && (
                    <div className="flex justify-between">
                      <span className="text-purple-400">Casa:</span>
                      <span className="text-purple-200">{calculo.posicao_calculada.casa}ª</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-purple-400">Fórmula:</span>
                    <span className="text-purple-200 capitalize">{calculo.formula_usada}</span>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-purple-700/30">
                  <p className="text-purple-300 text-xs line-clamp-2">{calculo.parte.significado}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Biblioteca de Partes */}
      <div className="aurora-card">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <Star className="w-6 h-6 mr-2" />
          Biblioteca de Partes Árabes
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {partesFiltradas.map((parte) => (
            <motion.div
              key={parte.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: partesFiltradas.indexOf(parte) * 0.05 }}
              className={`bg-gradient-to-br ${getCategoriaColor(parte.categoria)} backdrop-blur-sm border rounded-lg p-6 cursor-pointer hover:scale-105 transition-all duration-300`}
              onClick={() => setParteSelecionada(parte)}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-purple-100">{parte.nome}</h3>
                  {parte.nome_arabe && (
                    <p className="text-purple-300 text-sm">{parte.nome_arabe}</p>
                  )}
                  {parte.nome_alternativo && (
                    <p className="text-purple-400 text-sm">{parte.nome_alternativo}</p>
                  )}
                </div>
                <div className="flex flex-col items-center">
                  <div className="text-purple-300 mb-1">{getDificuldadeIcon(parte.dificuldade_interpretacao)}</div>
                  <span className="text-xs text-purple-400 capitalize">{parte.categoria}</span>
                </div>
              </div>
              
              <p className="text-purple-200 text-sm mb-4 line-clamp-2">
                {parte.significado}
              </p>
              
              <div className="space-y-3">
                <div>
                  <span className="text-purple-400 text-sm font-medium">Fórmula Diurna:</span>
                  <p className="text-purple-200 text-sm">{parte.formula_diurna}</p>
                </div>
                
                <div>
                  <span className="text-purple-400 text-sm font-medium">Fórmula Noturna:</span>
                  <p className="text-purple-200 text-sm">{parte.formula_noturna}</p>
                </div>
                
                <div>
                  <span className="text-purple-400 text-sm font-medium">Áreas de Influência:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {parte.areas_influencia.slice(0, 3).map((area, index) => (
                      <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {area}
                      </span>
                    ))}
                    {parte.areas_influencia.length > 3 && (
                      <span className="text-xs text-purple-400">+{parte.areas_influencia.length - 3}</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal da Parte Selecionada */}
      <AnimatePresence>
        {parteSelecionada && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setParteSelecionada(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="aurora-card max-w-6xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="aurora-title text-3xl">{parteSelecionada.nome}</h2>
                  {parteSelecionada.nome_arabe && (
                    <p className="text-purple-300 text-lg">{parteSelecionada.nome_arabe}</p>
                  )}
                  {parteSelecionada.nome_alternativo && (
                    <p className="text-purple-400">{parteSelecionada.nome_alternativo}</p>
                  )}
                  <div className="flex items-center space-x-2 mt-2">
                    {getDificuldadeIcon(parteSelecionada.dificuldade_interpretacao)}
                    <span className="bg-purple-600/30 px-2 py-1 rounded text-purple-200 text-sm capitalize">
                      {parteSelecionada.categoria}
                    </span>
                    <span className="bg-blue-600/30 px-2 py-1 rounded text-blue-200 text-sm capitalize">
                      {parteSelecionada.dificuldade_interpretacao}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setParteSelecionada(null)}
                  className="text-purple-400 hover:text-purple-200 text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Fórmulas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-yellow-800/20 border border-yellow-600/30 rounded-lg p-4">
                  <h3 className="text-yellow-300 font-medium mb-3">☀️ Fórmula Diurna</h3>
                  <p className="text-yellow-200 text-sm font-mono">{parteSelecionada.formula_diurna}</p>
                </div>

                <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-4">
                  <h3 className="text-blue-300 font-medium mb-3">🌙 Fórmula Noturna</h3>
                  <p className="text-blue-200 text-sm font-mono">{parteSelecionada.formula_noturna}</p>
                </div>
              </div>

              {/* Significado e Interpretação */}
              <div className="mb-6">
                <h3 className="text-purple-300 font-medium mb-3">Significado</h3>
                <p className="text-purple-200 text-sm mb-4">{parteSelecionada.significado}</p>
                <p className="text-purple-200 text-sm">{parteSelecionada.interpretacao_geral}</p>
              </div>

              {/* Áreas de Influência */}
              <div className="mb-6">
                <h3 className="text-purple-300 font-medium mb-3">Áreas de Influência</h3>
                <div className="flex flex-wrap gap-2">
                  {parteSelecionada.areas_influencia.map((area, index) => (
                    <span key={index} className="text-sm bg-purple-600/30 px-3 py-1 rounded text-purple-200">
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Correspondências */}
              {parteSelecionada.correspondencias && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {parteSelecionada.correspondencias.planeta_regente && (
                    <div className="bg-purple-800/20 rounded-lg p-4">
                      <h4 className="text-purple-300 font-medium mb-3">🪐 Planeta Regente</h4>
                      <span className="text-sm bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {parteSelecionada.correspondencias.planeta_regente}
                      </span>
                    </div>
                  )}

                  <div className="bg-purple-800/20 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-3">🎨 Cores</h4>
                    <div className="flex flex-wrap gap-2">
                      {parteSelecionada.correspondencias.cores.map((cor, index) => (
                        <span key={index} className="text-xs bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                          {cor}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-purple-800/20 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-3">💎 Cristais</h4>
                    <div className="flex flex-wrap gap-2">
                      {parteSelecionada.correspondencias.cristais.map((cristal, index) => (
                        <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                          {cristal}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-purple-800/20 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-3">🌿 Ervas</h4>
                    <div className="flex flex-wrap gap-2">
                      {parteSelecionada.correspondencias.ervas.map((erva, index) => (
                        <span key={index} className="text-xs bg-green-600/30 px-2 py-1 rounded text-green-200">
                          {erva}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Práticas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-indigo-800/20 border border-indigo-600/30 rounded-lg p-4">
                  <h4 className="text-indigo-300 font-medium mb-3">🔮 Rituais Recomendados</h4>
                  <div className="flex flex-wrap gap-2">
                    {parteSelecionada.rituais_recomendados.map((ritual, index) => (
                      <span key={index} className="text-xs bg-indigo-600/30 px-2 py-1 rounded text-indigo-200">
                        {ritual}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-teal-800/20 border border-teal-600/30 rounded-lg p-4">
                  <h4 className="text-teal-300 font-medium mb-3">⏰ Timing Favorável</h4>
                  <div className="flex flex-wrap gap-2">
                    {parteSelecionada.timing_favoravel.map((timing, index) => (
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
                  <h4 className="text-orange-300 font-medium mb-2">📜 História Tradicional</h4>
                  <p className="text-orange-200 text-sm">{parteSelecionada.historia_tradicional}</p>
                </div>

                <div className="bg-pink-800/20 border border-pink-600/30 rounded-lg p-4">
                  <h4 className="text-pink-300 font-medium mb-2">🔮 Uso Moderno</h4>
                  <p className="text-pink-200 text-sm">{parteSelecionada.uso_moderno}</p>
                </div>

                {parteSelecionada.aspectos_importantes.length > 0 && (
                  <div className="bg-violet-800/20 border border-violet-600/30 rounded-lg p-4">
                    <h4 className="text-violet-300 font-medium mb-3 flex items-center">
                      <Info className="w-4 h-4 mr-2" />
                      Aspectos Importantes
                    </h4>
                    <ul className="space-y-1">
                      {parteSelecionada.aspectos_importantes.map((aspecto, index) => (
                        <li key={index} className="text-violet-200 text-sm flex items-start">
                          <span className="w-2 h-2 bg-violet-400 rounded-full mr-2 mt-1.5"></span>
                          {aspecto}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal do Cálculo Selecionado */}
      <AnimatePresence>
        {calculoSelecionado && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setCalculoSelecionado(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="aurora-card max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="aurora-title text-2xl">{calculoSelecionado.parte.nome}</h2>
                  <p className="text-purple-300">Posição: {formatarPosicao(calculoSelecionado.posicao_calculada)}</p>
                  {calculoSelecionado.posicao_calculada.casa && (
                    <p className="text-purple-400">Casa: {calculoSelecionado.posicao_calculada.casa}ª</p>
                  )}
                </div>
                <button
                  onClick={() => setCalculoSelecionado(null)}
                  className="text-purple-400 hover:text-purple-200 text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Interpretação por Signo */}
              <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-4 mb-6">
                <h3 className="text-blue-300 font-medium mb-3">Interpretação no Signo</h3>
                <p className="text-blue-200 text-sm">
                  {calculoSelecionado.parte.interpretacao_nos_signos[calculoSelecionado.posicao_calculada.signo] || 
                   'Interpretação não disponível para este signo.'}
                </p>
              </div>

              {/* Interpretação por Casa */}
              {calculoSelecionado.posicao_calculada.casa && (
                <div className="bg-green-800/20 border border-green-600/30 rounded-lg p-4 mb-6">
                  <h3 className="text-green-300 font-medium mb-3">Interpretação na Casa</h3>
                  <p className="text-green-200 text-sm">
                    {calculoSelecionado.parte.interpretacao_nas_casas[calculoSelecionado.posicao_calculada.casa.toString()] || 
                     'Interpretação não disponível para esta casa.'}
                  </p>
                </div>
              )}

              {/* Aspectos Formados */}
              <div className="bg-purple-800/20 border border-purple-600/30 rounded-lg p-4">
                <h3 className="text-purple-300 font-medium mb-3">Aspectos Formados (Simulados)</h3>
                <div className="flex flex-wrap gap-2">
                  {calculoSelecionado.aspectos_formados.map((aspecto, index) => (
                    <span key={index} className="text-sm bg-purple-600/30 px-3 py-1 rounded text-purple-200">
                      {aspecto}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PartesArabes;
