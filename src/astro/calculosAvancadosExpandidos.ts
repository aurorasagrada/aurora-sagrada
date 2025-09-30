import { SweDate, SweHouse, SweCalc, SweAspect } from 'swisseph';

export interface PosicaoPlanetaria {
  planeta: string;
  simbolo: string;
  longitude: number;
  latitude: number;
  distancia: number;
  velocidade: number;
  signo: string;
  grau: number;
  minuto: number;
  segundo: number;
  casa: number;
  retrogrado: boolean;
  dignidade: 'domicilio' | 'exaltacao' | 'exilio' | 'queda' | 'neutro';
}

export interface Aspecto {
  planeta1: string;
  planeta2: string;
  tipo: string;
  orbe: number;
  exato: boolean;
  aplicativo: boolean;
  separativo: boolean;
  interpretacao: string;
  forca: number; // 1-10
}

export interface MansaoLunar {
  numero: number;
  nome: string;
  nomeArabico: string;
  grauInicio: number;
  grauFim: number;
  estrelaFixa: string;
  natureza: 'benefica' | 'malefica' | 'neutra';
  elemento: string;
  poder: string;
  usosMagicos: string[];
  talismans: string[];
  pedras: string[];
  ervas: string[];
  anjos: string[];
  interpretacao: string;
}

export interface TransitoPlanetario {
  planetaTransitante: string;
  planetaNatal: string;
  tipoAspecto: string;
  dataExata: Date;
  orbeAtual: number;
  duracao: string;
  intensidade: number;
  interpretacao: string;
  recomendacoes: string[];
}

export interface FaseLunar {
  nome: string;
  simbolo: string;
  porcentagem: number;
  dataProxima: Date;
  signoLunar: string;
  mansaoLunar: MansaoLunar;
  aspectosLunares: Aspecto[];
  energiaDominante: string;
  ritualRecomendado: string;
  correspondencias: {
    cores: string[];
    pedras: string[];
    ervas: string[];
    incensos: string[];
  };
}

export interface EclipseInfo {
  tipo: 'solar' | 'lunar';
  data: Date;
  signo: string;
  grau: number;
  visibilidade: string;
  duracao: string;
  significado: string;
  influencias: string[];
  preparacaoRitual: string[];
}

export interface RetrogradacaoInfo {
  planeta: string;
  dataInicio: Date;
  dataFim: Date;
  signosAfetados: string[];
  intensidade: number;
  significado: string;
  areasAfetadas: string[];
  recomendacoes: string[];
}

export class CalculosAstrologicosAvancados {
  private planetas = [
    { id: 0, nome: 'Sol', simbolo: '☉' },
    { id: 1, nome: 'Lua', simbolo: '☽' },
    { id: 2, nome: 'Mercúrio', simbolo: '☿' },
    { id: 3, nome: 'Vênus', simbolo: '♀' },
    { id: 4, nome: 'Marte', simbolo: '♂' },
    { id: 5, nome: 'Júpiter', simbolo: '♃' },
    { id: 6, nome: 'Saturno', simbolo: '♄' },
    { id: 7, nome: 'Urano', simbolo: '♅' },
    { id: 8, nome: 'Netuno', simbolo: '♆' },
    { id: 9, nome: 'Plutão', simbolo: '♇' }
  ];

  private signos = [
    'Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem',
    'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'
  ];

  private mansoesLunares: MansaoLunar[] = [
    {
      numero: 1,
      nome: "Al-Sharatain",
      nomeArabico: "الشرطان",
      grauInicio: 0,
      grauFim: 12.857,
      estrelaFixa: "Hamal (α Arietis)",
      natureza: "benefica",
      elemento: "Fogo",
      poder: "Iniciação e Novos Começos",
      usosMagicos: ["Rituais de início", "Proteção em viagens", "Cura de doenças"],
      talismans: ["Anel de ferro com rubi", "Amuleto de carneiro"],
      pedras: ["Rubi", "Jaspe vermelho", "Hematita"],
      ervas: ["Pimenta", "Gengibre", "Alecrim"],
      anjos: ["Geniel", "Enediel"],
      interpretacao: "Tempo favorável para iniciar novos projetos e empreendimentos. Energia de pioneirismo e coragem."
    },
    {
      numero: 2,
      nome: "Al-Butain",
      nomeArabico: "البطين",
      grauInicio: 12.857,
      grauFim: 25.714,
      estrelaFixa: "Sheratan (β Arietis)",
      natureza: "benefica",
      elemento: "Terra",
      poder: "Estabilidade e Fundação",
      usosMagicos: ["Rituais de prosperidade", "Proteção do lar", "Crescimento de plantas"],
      talismans: ["Selo de cobre com esmeralda", "Amuleto de touro"],
      pedras: ["Esmeralda", "Jade", "Malaquita"],
      ervas: ["Hortelã", "Tomilho", "Sálvia"],
      anjos: ["Enediel", "Anixiel"],
      interpretacao: "Período excelente para estabelecer bases sólidas e trabalhar com a terra. Favorece agricultura e construção."
    },
    {
      numero: 3,
      nome: "Al-Thurayya",
      nomeArabico: "الثريا",
      grauInicio: 25.714,
      grauFim: 38.571,
      estrelaFixa: "Plêiades (M45)",
      natureza: "benefica",
      elemento: "Ar",
      poder: "Comunicação e Conhecimento",
      usosMagicos: ["Rituais de sabedoria", "Comunicação com espíritos", "Estudos esotéricos"],
      talismans: ["Cristal de quartzo com inscrições", "Amuleto das sete estrelas"],
      pedras: ["Cristal de quartzo", "Ametista", "Sodalita"],
      ervas: ["Lavanda", "Menta", "Erva-doce"],
      anjos: ["Anixiel", "Azariel"],
      interpretacao: "Tempo propício para estudos, comunicação e trabalhos intelectuais. Favorece a intuição e a clarividência."
    }
    // Adicionar as outras 25 mansões lunares...
  ];

  constructor() {
    // Inicialização da biblioteca Swiss Ephemeris
  }

  public calcularPosicoesCompletas(data: Date, latitude: number = -23.5505, longitude: number = -46.6333): PosicaoPlanetaria[] {
    const posicoes: PosicaoPlanetaria[] = [];
    
    for (const planeta of this.planetas) {
      // Simulação de cálculo - em implementação real usaria Swiss Ephemeris
      const longitude = Math.random() * 360;
      const signoIndex = Math.floor(longitude / 30);
      const grauNoSigno = longitude % 30;
      
      posicoes.push({
        planeta: planeta.nome,
        simbolo: planeta.simbolo,
        longitude: longitude,
        latitude: Math.random() * 10 - 5,
        distancia: Math.random() * 10 + 1,
        velocidade: Math.random() * 2 - 1,
        signo: this.signos[signoIndex],
        grau: Math.floor(grauNoSigno),
        minuto: Math.floor((grauNoSigno % 1) * 60),
        segundo: Math.floor(((grauNoSigno % 1) * 60 % 1) * 60),
        casa: Math.floor(Math.random() * 12) + 1,
        retrogrado: Math.random() > 0.8,
        dignidade: this.calcularDignidade(planeta.nome, this.signos[signoIndex])
      });
    }
    
    return posicoes;
  }

  public calcularAspectos(posicoes: PosicaoPlanetaria[]): Aspecto[] {
    const aspectos: Aspecto[] = [];
    const tiposAspectos = [
      { nome: 'Conjunção', grau: 0, orbe: 8 },
      { nome: 'Sextil', grau: 60, orbe: 6 },
      { nome: 'Quadratura', grau: 90, orbe: 8 },
      { nome: 'Trígono', grau: 120, orbe: 8 },
      { nome: 'Oposição', grau: 180, orbe: 8 },
      { nome: 'Quincúncio', grau: 150, orbe: 3 },
      { nome: 'Semisextil', grau: 30, orbe: 2 },
      { nome: 'Semiquadratura', grau: 45, orbe: 2 },
      { nome: 'Sesquiquadratura', grau: 135, orbe: 2 }
    ];

    for (let i = 0; i < posicoes.length; i++) {
      for (let j = i + 1; j < posicoes.length; j++) {
        const planeta1 = posicoes[i];
        const planeta2 = posicoes[j];
        const diferenca = Math.abs(planeta1.longitude - planeta2.longitude);
        const diferencaNormalizada = diferenca > 180 ? 360 - diferenca : diferenca;

        for (const aspecto of tiposAspectos) {
          const orbe = Math.abs(diferencaNormalizada - aspecto.grau);
          if (orbe <= aspecto.orbe) {
            aspectos.push({
              planeta1: planeta1.planeta,
              planeta2: planeta2.planeta,
              tipo: aspecto.nome,
              orbe: orbe,
              exato: orbe < 1,
              aplicativo: planeta1.velocidade > planeta2.velocidade,
              separativo: planeta1.velocidade < planeta2.velocidade,
              interpretacao: this.interpretarAspecto(planeta1.planeta, planeta2.planeta, aspecto.nome),
              forca: Math.max(1, 10 - Math.floor(orbe))
            });
          }
        }
      }
    }

    return aspectos.sort((a, b) => a.orbe - b.orbe);
  }

  public calcularMansaoLunar(longitudeLua: number): MansaoLunar {
    const mansaoIndex = Math.floor(longitudeLua / 12.857);
    return this.mansoesLunares[mansaoIndex] || this.mansoesLunares[0];
  }

  public calcularFaseLunar(data: Date): FaseLunar {
    // Simulação de cálculo de fase lunar
    const fases = [
      { nome: 'Lua Nova', simbolo: '🌑', porcentagem: 0 },
      { nome: 'Lua Crescente', simbolo: '🌒', porcentagem: 25 },
      { nome: 'Lua Cheia', simbolo: '🌕', porcentagem: 100 },
      { nome: 'Lua Minguante', simbolo: '🌘', porcentagem: 75 }
    ];
    
    const faseAtual = fases[Math.floor(Math.random() * fases.length)];
    const longitudeLua = Math.random() * 360;
    const mansaoLunar = this.calcularMansaoLunar(longitudeLua);
    
    return {
      nome: faseAtual.nome,
      simbolo: faseAtual.simbolo,
      porcentagem: faseAtual.porcentagem + Math.random() * 10 - 5,
      dataProxima: new Date(data.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000),
      signoLunar: this.signos[Math.floor(longitudeLua / 30)],
      mansaoLunar: mansaoLunar,
      aspectosLunares: [], // Seria calculado com base na posição lunar
      energiaDominante: this.determinarEnergiaDominante(faseAtual.nome, mansaoLunar),
      ritualRecomendado: this.recomendarRitual(faseAtual.nome, mansaoLunar),
      correspondencias: {
        cores: mansaoLunar.pedras.map(p => this.mapearCorPedra(p)),
        pedras: mansaoLunar.pedras,
        ervas: mansaoLunar.ervas,
        incensos: this.mapearIncensos(mansaoLunar.elemento)
      }
    };
  }

  public calcularTransitos(posicoes: PosicaoPlanetaria[], dataNascimento: Date): TransitoPlanetario[] {
    // Simulação de cálculo de trânsitos
    const transitos: TransitoPlanetario[] = [];
    
    for (const planeta of posicoes) {
      if (Math.random() > 0.7) { // 30% de chance de ter um trânsito significativo
        transitos.push({
          planetaTransitante: planeta.planeta,
          planetaNatal: this.planetas[Math.floor(Math.random() * this.planetas.length)].nome,
          tipoAspecto: ['Conjunção', 'Sextil', 'Quadratura', 'Trígono', 'Oposição'][Math.floor(Math.random() * 5)],
          dataExata: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000),
          orbeAtual: Math.random() * 5,
          duracao: this.calcularDuracaoTransito(planeta.planeta),
          intensidade: Math.floor(Math.random() * 10) + 1,
          interpretacao: this.interpretarTransito(planeta.planeta),
          recomendacoes: this.gerarRecomendacoesTransito(planeta.planeta)
        });
      }
    }
    
    return transitos.sort((a, b) => a.orbeAtual - b.orbeAtual);
  }

  public calcularEclipses(ano: number): EclipseInfo[] {
    // Simulação de cálculo de eclipses
    const eclipses: EclipseInfo[] = [];
    
    // Normalmente há 2-5 eclipses por ano
    const numeroEclipses = Math.floor(Math.random() * 4) + 2;
    
    for (let i = 0; i < numeroEclipses; i++) {
      const tipo = Math.random() > 0.5 ? 'solar' : 'lunar';
      const signo = this.signos[Math.floor(Math.random() * 12)];
      
      eclipses.push({
        tipo: tipo,
        data: new Date(ano, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
        signo: signo,
        grau: Math.floor(Math.random() * 30),
        visibilidade: ['Total', 'Parcial', 'Anular'][Math.floor(Math.random() * 3)],
        duracao: `${Math.floor(Math.random() * 3) + 1}h ${Math.floor(Math.random() * 60)}min`,
        significado: this.interpretarEclipse(tipo, signo),
        influencias: this.gerarInfluenciasEclipse(tipo, signo),
        preparacaoRitual: this.gerarPreparacaoEclipse(tipo)
      });
    }
    
    return eclipses.sort((a, b) => a.data.getTime() - b.data.getTime());
  }

  public calcularRetrogradacoes(ano: number): RetrogradacaoInfo[] {
    const retrogradacoes: RetrogradacaoInfo[] = [];
    const planetasRetrogrados = ['Mercúrio', 'Vênus', 'Marte', 'Júpiter', 'Saturno', 'Urano', 'Netuno', 'Plutão'];
    
    for (const planeta of planetasRetrogrados) {
      const numeroRetrogradacoes = planeta === 'Mercúrio' ? 3 : 1;
      
      for (let i = 0; i < numeroRetrogradacoes; i++) {
        const dataInicio = new Date(ano, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
        const duracao = this.calcularDuracaoRetrogradacao(planeta);
        const dataFim = new Date(dataInicio.getTime() + duracao * 24 * 60 * 60 * 1000);
        
        retrogradacoes.push({
          planeta: planeta,
          dataInicio: dataInicio,
          dataFim: dataFim,
          signosAfetados: this.calcularSignosAfetados(planeta),
          intensidade: Math.floor(Math.random() * 10) + 1,
          significado: this.interpretarRetrogradacao(planeta),
          areasAfetadas: this.calcularAreasAfetadas(planeta),
          recomendacoes: this.gerarRecomendacoesRetrogradacao(planeta)
        });
      }
    }
    
    return retrogradacoes.sort((a, b) => a.dataInicio.getTime() - b.dataInicio.getTime());
  }

  private calcularDignidade(planeta: string, signo: string): 'domicilio' | 'exaltacao' | 'exilio' | 'queda' | 'neutro' {
    const dignidades: { [key: string]: { [key: string]: string } } = {
      'Sol': { 'Leão': 'domicilio', 'Áries': 'exaltacao', 'Aquário': 'exilio', 'Libra': 'queda' },
      'Lua': { 'Câncer': 'domicilio', 'Touro': 'exaltacao', 'Capricórnio': 'exilio', 'Escorpião': 'queda' },
      'Mercúrio': { 'Gêmeos': 'domicilio', 'Virgem': 'domicilio', 'Virgem': 'exaltacao', 'Sagitário': 'exilio', 'Peixes': 'exilio' },
      'Vênus': { 'Touro': 'domicilio', 'Libra': 'domicilio', 'Peixes': 'exaltacao', 'Escorpião': 'exilio', 'Áries': 'exilio', 'Virgem': 'queda' },
      'Marte': { 'Áries': 'domicilio', 'Escorpião': 'domicilio', 'Capricórnio': 'exaltacao', 'Libra': 'exilio', 'Touro': 'exilio', 'Câncer': 'queda' }
    };
    
    return (dignidades[planeta]?.[signo] as any) || 'neutro';
  }

  private interpretarAspecto(planeta1: string, planeta2: string, aspecto: string): string {
    const interpretacoes: { [key: string]: string } = {
      'Sol-Lua Conjunção': 'União harmoniosa entre consciência e inconsciente. Momento de síntese e integração.',
      'Sol-Lua Oposição': 'Tensão entre ego e emoções. Necessidade de equilibrar razão e sentimento.',
      'Mercúrio-Vênus Conjunção': 'Comunicação harmoniosa e diplomática. Favorável para arte e relacionamentos.',
      'Marte-Júpiter Trígono': 'Ação expansiva e otimista. Excelente para empreendimentos e aventuras.',
      'Saturno-Plutão Quadratura': 'Transformação através de disciplina. Período de reestruturação profunda.'
    };
    
    const chave = `${planeta1}-${planeta2} ${aspecto}`;
    return interpretacoes[chave] || `Aspecto ${aspecto} entre ${planeta1} e ${planeta2} requer atenção especial.`;
  }

  private determinarEnergiaDominante(fase: string, mansao: MansaoLunar): string {
    const energias: { [key: string]: string } = {
      'Lua Nova': 'Renovação e Novos Começos',
      'Lua Crescente': 'Crescimento e Expansão',
      'Lua Cheia': 'Culminação e Manifestação',
      'Lua Minguante': 'Liberação e Purificação'
    };
    
    return `${energias[fase]} com influência de ${mansao.poder}`;
  }

  private recomendarRitual(fase: string, mansao: MansaoLunar): string {
    const rituais: { [key: string]: string } = {
      'Lua Nova': 'Ritual de intenções e plantio de sementes energéticas',
      'Lua Crescente': 'Ritual de crescimento e atração',
      'Lua Cheia': 'Ritual de manifestação e gratidão',
      'Lua Minguante': 'Ritual de banimento e limpeza'
    };
    
    return `${rituais[fase]} utilizando ${mansao.ervas.join(', ')} e ${mansao.pedras.join(', ')}`;
  }

  private mapearCorPedra(pedra: string): string {
    const cores: { [key: string]: string } = {
      'Rubi': 'Vermelho',
      'Esmeralda': 'Verde',
      'Ametista': 'Violeta',
      'Cristal de quartzo': 'Transparente',
      'Jade': 'Verde',
      'Hematita': 'Preto'
    };
    
    return cores[pedra] || 'Branco';
  }

  private mapearIncensos(elemento: string): string[] {
    const incensos: { [key: string]: string[] } = {
      'Fogo': ['Olíbano', 'Canela', 'Cravo'],
      'Terra': ['Patchouli', 'Vetiver', 'Cedro'],
      'Ar': ['Lavanda', 'Eucalipto', 'Menta'],
      'Água': ['Jasmim', 'Rosa', 'Sândalo']
    };
    
    return incensos[elemento] || ['Olíbano'];
  }

  private calcularDuracaoTransito(planeta: string): string {
    const duracoes: { [key: string]: string } = {
      'Sol': '1 dia',
      'Lua': '2-3 horas',
      'Mercúrio': '1-2 dias',
      'Vênus': '2-3 dias',
      'Marte': '1-2 semanas',
      'Júpiter': '1-2 meses',
      'Saturno': '2-3 meses',
      'Urano': '6-12 meses',
      'Netuno': '1-2 anos',
      'Plutão': '2-3 anos'
    };
    
    return duracoes[planeta] || '1 semana';
  }

  private interpretarTransito(planeta: string): string {
    const interpretacoes: { [key: string]: string } = {
      'Sol': 'Período de foco na identidade e propósito de vida.',
      'Lua': 'Momento de atenção às emoções e intuição.',
      'Mercúrio': 'Fase de comunicação e aprendizado intensificados.',
      'Vênus': 'Tempo favorável para relacionamentos e arte.',
      'Marte': 'Período de ação e iniciativa.',
      'Júpiter': 'Fase de expansão e oportunidades.',
      'Saturno': 'Momento de disciplina e responsabilidade.',
      'Urano': 'Período de mudanças e inovações.',
      'Netuno': 'Fase de espiritualidade e intuição.',
      'Plutão': 'Tempo de transformação profunda.'
    };
    
    return interpretacoes[planeta] || 'Período de influência planetária especial.';
  }

  private gerarRecomendacoesTransito(planeta: string): string[] {
    const recomendacoes: { [key: string]: string[] } = {
      'Sol': ['Foque em seus objetivos principais', 'Trabalhe sua autoestima', 'Assuma liderança'],
      'Lua': ['Pratique meditação', 'Cuide das emoções', 'Conecte-se com a família'],
      'Mercúrio': ['Estude algo novo', 'Melhore a comunicação', 'Organize documentos'],
      'Vênus': ['Cultive relacionamentos', 'Aprecie arte e beleza', 'Cuide da aparência'],
      'Marte': ['Inicie novos projetos', 'Pratique exercícios', 'Seja assertivo'],
      'Júpiter': ['Expanda horizontes', 'Busque conhecimento', 'Seja otimista'],
      'Saturno': ['Seja disciplinado', 'Assuma responsabilidades', 'Planeje o futuro'],
      'Urano': ['Abrace mudanças', 'Seja inovador', 'Liberte-se de limitações'],
      'Netuno': ['Desenvolva espiritualidade', 'Confie na intuição', 'Pratique compaixão'],
      'Plutão': ['Transforme-se profundamente', 'Libere o que não serve', 'Renasça']
    };
    
    return recomendacoes[planeta] || ['Mantenha-se atento às influências planetárias'];
  }

  private interpretarEclipse(tipo: 'solar' | 'lunar', signo: string): string {
    const base = tipo === 'solar' ? 
      'Eclipse solar representa novos começos e oportunidades' : 
      'Eclipse lunar representa culminações e liberações';
    
    return `${base} no signo de ${signo}, trazendo transformações na área regida por este signo.`;
  }

  private gerarInfluenciasEclipse(tipo: 'solar' | 'lunar', signo: string): string[] {
    return [
      `Transformações na área de ${signo}`,
      'Mudanças inesperadas',
      'Revelações importantes',
      'Oportunidades de crescimento',
      'Necessidade de adaptação'
    ];
  }

  private gerarPreparacaoEclipse(tipo: 'solar' | 'lunar'): string[] {
    const base = [
      'Medite sobre suas intenções',
      'Faça limpeza energética',
      'Evite decisões importantes 24h antes e depois'
    ];
    
    if (tipo === 'solar') {
      base.push('Plante sementes de novos projetos');
    } else {
      base.push('Libere o que não serve mais');
    }
    
    return base;
  }

  private calcularDuracaoRetrogradacao(planeta: string): number {
    const duracoes: { [key: string]: number } = {
      'Mercúrio': 21,
      'Vênus': 42,
      'Marte': 72,
      'Júpiter': 120,
      'Saturno': 140,
      'Urano': 155,
      'Netuno': 160,
      'Plutão': 165
    };
    
    return duracoes[planeta] || 30;
  }

  private calcularSignosAfetados(planeta: string): string[] {
    // Simplificação - normalmente seria baseado na posição real
    const numSignos = Math.floor(Math.random() * 3) + 1;
    const signosAleatorios = [...this.signos].sort(() => 0.5 - Math.random()).slice(0, numSignos);
    return signosAleatorios;
  }

  private interpretarRetrogradacao(planeta: string): string {
    const interpretacoes: { [key: string]: string } = {
      'Mercúrio': 'Período de revisão na comunicação, tecnologia e viagens.',
      'Vênus': 'Tempo de reavaliação em relacionamentos e valores.',
      'Marte': 'Fase de repensar ações e estratégias.',
      'Júpiter': 'Momento de crescimento interno e sabedoria.',
      'Saturno': 'Período de reestruturação e responsabilidade.',
      'Urano': 'Tempo de mudanças internas e inovação.',
      'Netuno': 'Fase de aprofundamento espiritual.',
      'Plutão': 'Período de transformação profunda interna.'
    };
    
    return interpretacoes[planeta] || 'Período de reflexão e revisão.';
  }

  private calcularAreasAfetadas(planeta: string): string[] {
    const areas: { [key: string]: string[] } = {
      'Mercúrio': ['Comunicação', 'Tecnologia', 'Viagens', 'Contratos'],
      'Vênus': ['Relacionamentos', 'Finanças', 'Arte', 'Beleza'],
      'Marte': ['Ação', 'Energia', 'Conflitos', 'Esportes'],
      'Júpiter': ['Educação', 'Filosofia', 'Viagens', 'Justiça'],
      'Saturno': ['Carreira', 'Responsabilidades', 'Estruturas', 'Disciplina'],
      'Urano': ['Tecnologia', 'Inovação', 'Liberdade', 'Mudanças'],
      'Netuno': ['Espiritualidade', 'Intuição', 'Arte', 'Ilusões'],
      'Plutão': ['Transformação', 'Poder', 'Psicologia', 'Renascimento']
    };
    
    return areas[planeta] || ['Vida em geral'];
  }

  private gerarRecomendacoesRetrogradacao(planeta: string): string[] {
    const recomendacoes: { [key: string]: string[] } = {
      'Mercúrio': ['Revise contratos', 'Faça backup de dados', 'Seja paciente com tecnologia'],
      'Vênus': ['Reavalie relacionamentos', 'Cuide das finanças', 'Evite grandes compras'],
      'Marte': ['Evite conflitos', 'Replaneje estratégias', 'Pratique paciência'],
      'Júpiter': ['Estude filosofia', 'Reflita sobre crenças', 'Seja moderado'],
      'Saturno': ['Reestruture responsabilidades', 'Seja disciplinado', 'Planeje com cuidado'],
      'Urano': ['Adapte-se a mudanças', 'Seja flexível', 'Inove internamente'],
      'Netuno': ['Medite regularmente', 'Confie na intuição', 'Evite ilusões'],
      'Plutão': ['Transforme-se internamente', 'Libere o passado', 'Renove-se']
    };
    
    return recomendacoes[planeta] || ['Mantenha-se atento às influências'];
  }
}
