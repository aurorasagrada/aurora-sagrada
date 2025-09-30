/**
 * Sistema de Cálculos Astrológicos Avançados
 * Integra dados das mansões lunares, correspondências e efemérides
 */

interface PosicaoPlanetaria {
  longitude: number;
  latitude: number;
  signo: string;
  grau: number;
  minuto: number;
  retrograde?: boolean;
}

interface MansaoLunar {
  numero: number;
  nome: string;
  nomeArabico: string;
  espiritoToscano: string;
  grausInicio: number;
  grausFim: number;
  natureza: string;
  regente: string;
  significado: string;
  usosMagicos: string[];
  favoravel: string[];
  desfavoravel: string[];
  correspondencias: {
    ervas: string[];
    pedras: string[];
    cores: string[];
    incensos: string[];
    metais: string[];
    animais: string[];
    deusas: string[];
  };
  simbolo: string;
  selo: string;
  invocacao: string;
  hinoOrfico: string;
  operacaoAlquimica: string;
}

interface FaseLunar {
  nome: string;
  simbolo: string;
  porcentagem: number;
  energia: string;
  favoravel: string[];
  desfavoravel: string[];
}

interface DeusaDoDia {
  nome: string;
  origem: string;
  dominio: string[];
  energia: string;
  cor: string;
  simbolo: string;
  oferendas: string[];
  invocacao: string;
  mantra: string;
}

class CalculosAstrologicos {
  private signos = [
    'Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem',
    'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'
  ];

  private deusasPorDia: { [key: number]: DeusaDoDia } = {
    1: { nome: 'Hécate', origem: 'Grega', dominio: ['Magia', 'Encruzilhadas', 'Lua Negra'], energia: 'Transformação', cor: '#000080', simbolo: '🔱', oferendas: ['Mel', 'Ovos', 'Alho'], invocacao: 'Hécate Kleidouchos, guardiã das chaves dos mistérios, abra os caminhos da sabedoria oculta.', mantra: 'Hekate Phosphoros' },
    2: { nome: 'Diana', origem: 'Romana', dominio: ['Caça', 'Lua', 'Natureza'], energia: 'Proteção', cor: '#C0C0C0', simbolo: '🏹', oferendas: ['Frutas silvestres', 'Água de fonte'], invocacao: 'Diana Caçadora, protetora da natureza selvagem, concede-me tua força e independência.', mantra: 'Diana Lucina' },
    3: { nome: 'Ísis', origem: 'Egípcia', dominio: ['Magia', 'Cura', 'Maternidade'], energia: 'Regeneração', cor: '#4169E1', simbolo: '𓊨', oferendas: ['Incenso de mirra', 'Água sagrada'], invocacao: 'Ísis, Grande Mãe, tecelã dos destinos, envolve-me em tua proteção maternal.', mantra: 'Isis Maat Netjer' },
    4: { nome: 'Afrodite', origem: 'Grega', dominio: ['Amor', 'Beleza', 'Prazer'], energia: 'Atração', cor: '#FF69B4', simbolo: '♀', oferendas: ['Rosas', 'Mel', 'Vinho doce'], invocacao: 'Afrodite Pandemos, deusa do amor universal, desperta a beleza em todas as coisas.', mantra: 'Aphrodite Kallisti' },
    5: { nome: 'Atena', origem: 'Grega', dominio: ['Sabedoria', 'Guerra Estratégica', 'Artesanato'], energia: 'Estratégia', cor: '#4682B4', simbolo: '🦉', oferendas: ['Azeite de oliva', 'Pão'], invocacao: 'Atena Pallas, deusa da sabedoria, ilumina minha mente com tua inteligência divina.', mantra: 'Athena Sophia' },
    6: { nome: 'Artemis', origem: 'Grega', dominio: ['Caça', 'Virgindade', 'Parto'], energia: 'Independência', cor: '#228B22', simbolo: '🌙', oferendas: ['Mel', 'Bolos de cevada'], invocacao: 'Artemis Potnia Theron, senhora dos animais selvagens, protege minha autonomia.', mantra: 'Artemis Phosphoros' },
    7: { nome: 'Perséfone', origem: 'Grega', dominio: ['Submundo', 'Primavera', 'Mistérios'], energia: 'Transformação', cor: '#8B008B', simbolo: '🌺', oferendas: ['Romãs', 'Flores da primavera'], invocacao: 'Perséfone Kore, rainha dos dois mundos, guia-me através das transformações.', mantra: 'Persephone Anassa' },
    8: { nome: 'Deméter', origem: 'Grega', dominio: ['Agricultura', 'Colheita', 'Fertilidade'], energia: 'Abundância', cor: '#DAA520', simbolo: '🌾', oferendas: ['Grãos', 'Pão', 'Frutas'], invocacao: 'Deméter Thesmophoros, nutridora da terra, abençoa meus projetos com abundância.', mantra: 'Demeter Karpophoros' },
    9: { nome: 'Hera', origem: 'Grega', dominio: ['Casamento', 'Família', 'Realeza'], energia: 'Compromisso', cor: '#800080', simbolo: '👑', oferendas: ['Romãs', 'Lírios'], invocacao: 'Hera Basileia, rainha dos céus, fortalece meus vínculos sagrados.', mantra: 'Hera Teleia' },
    10: { nome: 'Freya', origem: 'Nórdica', dominio: ['Amor', 'Fertilidade', 'Guerra'], energia: 'Paixão', cor: '#FFD700', simbolo: '🐱', oferendas: ['Hidromel', 'Âmbar'], invocacao: 'Freya Seidr, senhora da magia seidr, desperta minha paixão pela vida.', mantra: 'Freya Vanadis' },
    11: { nome: 'Brigid', origem: 'Celta', dominio: ['Forja', 'Poesia', 'Cura'], energia: 'Criatividade', cor: '#FF4500', simbolo: '🔥', oferendas: ['Leite', 'Manteiga', 'Pão'], invocacao: 'Brigid Exaltada, chama da inspiração, acende minha criatividade.', mantra: 'Brigid Bé Goibnenn' },
    12: { nome: 'Morrigan', origem: 'Celta', dominio: ['Guerra', 'Destino', 'Morte'], energia: 'Transformação', cor: '#000000', simbolo: '🐦‍⬛', oferendas: ['Carne', 'Cerveja escura'], invocacao: 'Morrigan Badb, profetisa dos destinos, revela-me os caminhos do poder.', mantra: 'Morrigan Phantom Queen' },
    13: { nome: 'Kali', origem: 'Hindu', dominio: ['Destruição', 'Tempo', 'Mudança'], energia: 'Libertação', cor: '#8B0000', simbolo: '🗡️', oferendas: ['Flores vermelhas', 'Incenso'], invocacao: 'Kali Ma, destruidora do ego, liberta-me de todas as ilusões.', mantra: 'Om Krim Kalikayai Namaha' },
    14: { nome: 'Lakshmi', origem: 'Hindu', dominio: ['Prosperidade', 'Fortuna', 'Beleza'], energia: 'Abundância', cor: '#FFD700', simbolo: '🪷', oferendas: ['Arroz', 'Açafrão', 'Ghee'], invocacao: 'Lakshmi Devi, fonte de toda prosperidade, abençoa-me com abundância.', mantra: 'Om Shreem Mahalakshmiyei Namaha' },
    15: { nome: 'Saraswati', origem: 'Hindu', dominio: ['Conhecimento', 'Artes', 'Sabedoria'], energia: 'Iluminação', cor: '#FFFFFF', simbolo: '🎵', oferendas: ['Livros', 'Flores brancas'], invocacao: 'Saraswati Devi, fonte do conhecimento divino, ilumina minha mente.', mantra: 'Om Aim Saraswatyai Namaha' },
    16: { nome: 'Durga', origem: 'Hindu', dominio: ['Proteção', 'Força', 'Justiça'], energia: 'Coragem', cor: '#FF0000', simbolo: '🦁', oferendas: ['Flores vermelhas', 'Frutas'], invocacao: 'Durga Ma, guerreira divina, concede-me força para vencer todos os obstáculos.', mantra: 'Om Dum Durgayei Namaha' },
    17: { nome: 'Quan Yin', origem: 'Chinesa', dominio: ['Compaixão', 'Misericórdia', 'Cura'], energia: 'Compaixão', cor: '#E6E6FA', simbolo: '🙏', oferendas: ['Chá', 'Flores de lótus'], invocacao: 'Quan Yin, deusa da misericórdia, enche meu coração de compaixão infinita.', mantra: 'Om Mani Padme Hum' },
    18: { nome: 'Tara', origem: 'Tibetana', dominio: ['Libertação', 'Proteção', 'Compaixão'], energia: 'Libertação', cor: '#00FF00', simbolo: '⭐', oferendas: ['Água pura', 'Flores'], invocacao: 'Tara Verde, libertadora de todos os medos, guia-me à iluminação.', mantra: 'Om Tare Tuttare Ture Soha' },
    19: { nome: 'Inanna', origem: 'Suméria', dominio: ['Amor', 'Guerra', 'Poder'], energia: 'Soberania', cor: '#FF1493', simbolo: '⭐', oferendas: ['Mel', 'Cerveja', 'Joias'], invocacao: 'Inanna, rainha do céu e da terra, desperta meu poder interior.', mantra: 'Inanna Nin-an-ak' },
    20: { nome: 'Ishtar', origem: 'Babilônica', dominio: ['Amor', 'Fertilidade', 'Guerra'], energia: 'Paixão', cor: '#DC143C', simbolo: '⭐', oferendas: ['Rosas', 'Incenso'], invocacao: 'Ishtar, estrela da manhã e da tarde, inflama minha paixão pela vida.', mantra: 'Ishtar Belit Ilani' },
    21: { nome: 'Sekhmet', origem: 'Egípcia', dominio: ['Cura', 'Guerra', 'Poder'], energia: 'Cura', cor: '#B22222', simbolo: '🦁', oferendas: ['Cerveja vermelha', 'Carne'], invocacao: 'Sekhmet, leoa poderosa, transforma minha raiva em força curativa.', mantra: 'Sekhmet Netjer Nebet' },
    22: { nome: 'Bastet', origem: 'Egípcia', dominio: ['Proteção', 'Alegria', 'Gatos'], energia: 'Alegria', cor: '#FFD700', simbolo: '🐱', oferendas: ['Leite', 'Peixe', 'Perfumes'], invocacao: 'Bastet, protetora alegre, enche minha vida de prazer e proteção.', mantra: 'Bastet Nebet Ankh' },
    23: { nome: 'Maat', origem: 'Egípcia', dominio: ['Justiça', 'Verdade', 'Ordem'], energia: 'Equilíbrio', cor: '#4169E1', simbolo: '⚖️', oferendas: ['Penas', 'Incenso'], invocacao: 'Maat, deusa da verdade, alinha minha vida com a ordem cósmica.', mantra: 'Maat Netjer Maat' },
    24: { nome: 'Nut', origem: 'Egípcia', dominio: ['Céu', 'Estrelas', 'Proteção'], energia: 'Expansão', cor: '#191970', simbolo: '⭐', oferendas: ['Água', 'Estrelas de papel'], invocacao: 'Nut, mãe celeste, cobre-me com tua proteção estelar.', mantra: 'Nut Netjer Pet' },
    25: { nome: 'Hathor', origem: 'Egípcia', dominio: ['Música', 'Dança', 'Amor'], energia: 'Harmonia', cor: '#FF69B4', simbolo: '🎵', oferendas: ['Vinho', 'Música', 'Espelhos'], invocacao: 'Hathor, senhora da alegria, enche minha vida de música e amor.', mantra: 'Hathor Nebet Hetepet' },
    26: { nome: 'Neith', origem: 'Egípcia', dominio: ['Tecelagem', 'Guerra', 'Sabedoria'], energia: 'Criação', cor: '#8B4513', simbolo: '🕷️', oferendas: ['Tecidos', 'Armas'], invocacao: 'Neith, tecelã dos destinos, ajuda-me a criar minha realidade.', mantra: 'Neith Netjer Sab' },
    27: { nome: 'Selene', origem: 'Grega', dominio: ['Lua', 'Noite', 'Magia'], energia: 'Intuição', cor: '#C0C0C0', simbolo: '🌙', oferendas: ['Água lunar', 'Prata'], invocacao: 'Selene, condutora da lua, ilumina meus caminhos noturnos.', mantra: 'Selene Phosphoros' },
    28: { nome: 'Luna', origem: 'Romana', dominio: ['Lua', 'Ciclos', 'Feminino'], energia: 'Ciclicidade', cor: '#E6E6FA', simbolo: '🌙', oferendas: ['Leite', 'Pérolas'], invocacao: 'Luna, deusa dos ciclos eternos, sincroniza-me com os ritmos naturais.', mantra: 'Luna Diva' },
    29: { nome: 'Ceres', origem: 'Romana', dominio: ['Agricultura', 'Grãos', 'Nutrição'], energia: 'Nutrição', cor: '#228B22', simbolo: '🌾', oferendas: ['Cereais', 'Pão'], invocacao: 'Ceres, nutridora universal, alimenta meu corpo e espírito.', mantra: 'Ceres Alma Mater' },
    30: { nome: 'Vesta', origem: 'Romana', dominio: ['Lar', 'Fogo Sagrado', 'Família'], energia: 'Proteção', cor: '#FF4500', simbolo: '🔥', oferendas: ['Óleo', 'Sal', 'Pão'], invocacao: 'Vesta, guardiã do fogo sagrado, protege meu lar e família.', mantra: 'Vesta Mater' }
  };

  /**
   * Calcula a posição da Lua e determina a mansão lunar
   */
  calcularMansaoLunar(date: Date): { mansao: number; nome: string; dados: any } {
    const longitude = this.calcularLongitudeLunar(date);
    const mansao = Math.floor(longitude / 12.857) + 1;
    
    // Dados das mansões lunares (simplificado)
    const mansoes = {
      1: { nome: 'Al-Sharatain', natureza: 'Marcial', regente: 'Marte' },
      2: { nome: 'Al-Butain', natureza: 'Solar', regente: 'Sol' },
      3: { nome: 'Al-Thurayya', natureza: 'Lunar', regente: 'Lua' },
      // ... continuar com todas as 28 mansões
    };

    return {
      mansao,
      nome: mansoes[mansao as keyof typeof mansoes]?.nome || `${mansao}ª Mansão`,
      dados: mansoes[mansao as keyof typeof mansoes] || {}
    };
  }

  /**
   * Calcula a longitude lunar (simplificado)
   */
  private calcularLongitudeLunar(date: Date): number {
    const JD = this.julianDay(date);
    const T = (JD - 2451545.0) / 36525.0;
    
    // Longitude média da Lua
    const L0 = 218.3164477 + 481267.88123421 * T;
    
    // Anomalia média da Lua
    const M = 134.9633964 + 477198.8675055 * T;
    
    // Argumento da latitude
    const F = 93.2720950 + 483202.0175233 * T;
    
    // Longitude eclíptica da Lua
    let longitude = L0 + 6.288774 * Math.sin(M * Math.PI / 180);
    longitude += 1.274027 * Math.sin((2 * 218.3164477 - M) * Math.PI / 180);
    longitude += 0.658314 * Math.sin(2 * 218.3164477 * Math.PI / 180);
    
    return longitude % 360;
  }

  /**
   * Calcula a fase lunar atual
   */
  calcularFaseLunar(date: Date): FaseLunar {
    const JD = this.julianDay(date);
    const T = (JD - 2451545.0) / 36525.0;
    
    // Cálculo simplificado da fase lunar
    const phase = ((JD - 2451550.1) / 29.530588853) % 1;
    
    if (phase < 0.125) {
      return {
        nome: 'Lua Nova',
        simbolo: '🌑',
        porcentagem: phase * 8,
        energia: 'Novos começos, intenções, plantio de sementes',
        favoravel: ['Rituais de manifestação', 'Novos projetos', 'Limpeza energética'],
        desfavoravel: ['Grandes decisões', 'Cirurgias', 'Confrontos']
      };
    } else if (phase < 0.375) {
      return {
        nome: 'Lua Crescente',
        simbolo: '🌓',
        porcentagem: (phase - 0.125) * 4 * 100,
        energia: 'Crescimento, construção, atração',
        favoravel: ['Rituais de crescimento', 'Estudos', 'Exercícios'],
        desfavoravel: ['Banimentos', 'Términos', 'Dietas']
      };
    } else if (phase < 0.625) {
      return {
        nome: 'Lua Cheia',
        simbolo: '🌕',
        porcentagem: 100 - ((phase - 0.375) * 4 * 100),
        energia: 'Culminação, poder máximo, realização',
        favoravel: ['Rituais de poder', 'Cura', 'Carregamento de cristais'],
        desfavoravel: ['Início de dietas', 'Cirurgias eletivas']
      };
    } else {
      return {
        nome: 'Lua Minguante',
        simbolo: '🌗',
        porcentagem: (1 - phase) * 4 * 100,
        energia: 'Liberação, banimento, limpeza',
        favoravel: ['Rituais de banimento', 'Limpeza', 'Términos'],
        desfavoravel: ['Novos projetos', 'Investimentos', 'Casamentos']
      };
    }
  }

  /**
   * Obtém a deusa do dia baseada no dia do mês
   */
  obterDeusaDoDia(date: Date): DeusaDoDia {
    const day = date.getDate();
    const adjustedDay = ((day - 1) % 30) + 1;
    return this.deusasPorDia[adjustedDay] || this.deusasPorDia[1];
  }

  /**
   * Calcula o signo solar atual
   */
  calcularSignoSolar(date: Date): { signo: string; grau: number; elemento: string; modalidade: string } {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // Datas aproximadas dos signos
    const signosData = [
      { signo: 'Capricórnio', inicio: [12, 22], fim: [1, 19], elemento: 'Terra', modalidade: 'Cardinal' },
      { signo: 'Aquário', inicio: [1, 20], fim: [2, 18], elemento: 'Ar', modalidade: 'Fixo' },
      { signo: 'Peixes', inicio: [2, 19], fim: [3, 20], elemento: 'Água', modalidade: 'Mutável' },
      { signo: 'Áries', inicio: [3, 21], fim: [4, 19], elemento: 'Fogo', modalidade: 'Cardinal' },
      { signo: 'Touro', inicio: [4, 20], fim: [5, 20], elemento: 'Terra', modalidade: 'Fixo' },
      { signo: 'Gêmeos', inicio: [5, 21], fim: [6, 20], elemento: 'Ar', modalidade: 'Mutável' },
      { signo: 'Câncer', inicio: [6, 21], fim: [7, 22], elemento: 'Água', modalidade: 'Cardinal' },
      { signo: 'Leão', inicio: [7, 23], fim: [8, 22], elemento: 'Fogo', modalidade: 'Fixo' },
      { signo: 'Virgem', inicio: [8, 23], fim: [9, 22], elemento: 'Terra', modalidade: 'Mutável' },
      { signo: 'Libra', inicio: [9, 23], fim: [10, 22], elemento: 'Ar', modalidade: 'Cardinal' },
      { signo: 'Escorpião', inicio: [10, 23], fim: [11, 21], elemento: 'Água', modalidade: 'Fixo' },
      { signo: 'Sagitário', inicio: [11, 22], fim: [12, 21], elemento: 'Fogo', modalidade: 'Mutável' }
    ];

    for (const signoData of signosData) {
      const [inicioMes, inicioDay] = signoData.inicio;
      const [fimMes, fimDay] = signoData.fim;
      
      if ((month === inicioMes && day >= inicioDay) || (month === fimMes && day <= fimDay)) {
        // Cálculo aproximado do grau
        let grau = 0;
        if (month === inicioMes) {
          grau = day - inicioDay;
        } else {
          const diasInicioMes = new Date(date.getFullYear(), inicioMes - 1, 0).getDate();
          grau = (diasInicioMes - inicioDay + 1) + day;
        }
        
        return {
          signo: signoData.signo,
          grau: Math.min(grau, 29),
          elemento: signoData.elemento,
          modalidade: signoData.modalidade
        };
      }
    }
    
    return { signo: 'Capricórnio', grau: 0, elemento: 'Terra', modalidade: 'Cardinal' };
  }

  /**
   * Calcula o dia juliano
   */
  private julianDay(date: Date): number {
    const Y = date.getUTCFullYear();
    let M = date.getUTCMonth() + 1;
    const D = date.getUTCDate() + (date.getUTCHours() + (date.getUTCMinutes() + date.getUTCSeconds() / 60) / 60) / 24;
    
    let A = Math.floor((14 - M) / 12);
    let y = Y + 4800 - A;
    let m = M + 12 * A - 3;
    
    return Math.floor((153 * m + 2) / 5) + D + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  }

  /**
   * Gera correspondências mágicas para o dia
   */
  gerarCorrespondenciasDoDia(date: Date): {
    cristais: string[];
    ervas: string[];
    cores: string[];
    incensos: string[];
    atividades: string[];
  } {
    const deusa = this.obterDeusaDoDia(date);
    const fase = this.calcularFaseLunar(date);
    const signo = this.calcularSignoSolar(date);
    
    // Correspondências baseadas na deusa, fase lunar e signo
    const correspondencias = {
      cristais: this.obterCristaisPorEnergia(deusa.energia, signo.elemento),
      ervas: this.obterErvasPorDominio(deusa.dominio, fase.nome),
      cores: [deusa.cor, this.obterCorPorElemento(signo.elemento)],
      incensos: this.obterIncensosPorDeusa(deusa.nome),
      atividades: [...fase.favoravel, ...this.obterAtividadesPorDeusa(deusa.nome)]
    };
    
    return correspondencias;
  }

  private obterCristaisPorEnergia(energia: string, elemento: string): string[] {
    const cristaisPorEnergia: { [key: string]: string[] } = {
      'Transformação': ['Obsidiana', 'Labradorita', 'Moldavita'],
      'Proteção': ['Hematita', 'Turmalina Negra', 'Ônix'],
      'Amor': ['Quartzo Rosa', 'Rodocrosita', 'Esmeralda'],
      'Sabedoria': ['Ametista', 'Sodalita', 'Lápis Lazúli'],
      'Abundância': ['Citrino', 'Pirita', 'Aventurina Verde'],
      'Cura': ['Quartzo Verde', 'Malaquita', 'Amazonita']
    };
    
    const cristaisPorElemento: { [key: string]: string[] } = {
      'Fogo': ['Cornalina', 'Jaspe Vermelho', 'Granada'],
      'Terra': ['Jaspe', 'Ágata', 'Quartzo Fumê'],
      'Ar': ['Cristal de Rocha', 'Fluorita', 'Celestita'],
      'Água': ['Água Marinha', 'Moonstone', 'Pérola']
    };
    
    return [...(cristaisPorEnergia[energia] || []), ...(cristaisPorElemento[elemento] || [])];
  }

  private obterErvasPorDominio(dominios: string[], fase: string): string[] {
    const ervasPorDominio: { [key: string]: string[] } = {
      'Magia': ['Artemísia', 'Verbena', 'Mandrágora'],
      'Amor': ['Rosa', 'Jasmim', 'Ylang-ylang'],
      'Proteção': ['Alecrim', 'Sálvia', 'Rue'],
      'Cura': ['Lavanda', 'Eucalipto', 'Camomila'],
      'Sabedoria': ['Sálvia', 'Ginkgo', 'Rosmarinus']
    };
    
    let ervas: string[] = [];
    dominios.forEach(dominio => {
      ervas = [...ervas, ...(ervasPorDominio[dominio] || [])];
    });
    
    return ervas;
  }

  private obterCorPorElemento(elemento: string): string {
    const coresPorElemento: { [key: string]: string } = {
      'Fogo': '#FF4500',
      'Terra': '#8B4513',
      'Ar': '#87CEEB',
      'Água': '#4682B4'
    };
    
    return coresPorElemento[elemento] || '#FFFFFF';
  }

  private obterIncensosPorDeusa(deusa: string): string[] {
    const incensosPorDeusa: { [key: string]: string[] } = {
      'Hécate': ['Mirra', 'Cipreste', 'Yew'],
      'Diana': ['Artemísia', 'Pinho', 'Cedro'],
      'Ísis': ['Mirra', 'Kyphi', 'Lótus'],
      'Afrodite': ['Rosa', 'Sândalo', 'Ylang-ylang'],
      'Atena': ['Olíbano', 'Oliveira', 'Sálvia']
    };
    
    return incensosPorDeusa[deusa] || ['Olíbano', 'Mirra', 'Sândalo'];
  }

  private obterAtividadesPorDeusa(deusa: string): string[] {
    const atividadesPorDeusa: { [key: string]: string[] } = {
      'Hécate': ['Rituais de encruzilhada', 'Trabalhos de sombra', 'Adivinhação'],
      'Diana': ['Caminhadas na natureza', 'Rituais de lua', 'Proteção de animais'],
      'Ísis': ['Rituais de cura', 'Trabalhos maternais', 'Magia egípcia'],
      'Afrodite': ['Rituais de amor', 'Trabalhos de beleza', 'Autoestima'],
      'Atena': ['Estudos', 'Planejamento estratégico', 'Artesanato']
    };
    
    return atividadesPorDeusa[deusa] || ['Meditação', 'Oração', 'Reflexão'];
  }
}

export default CalculosAstrologicos;
export type { PosicaoPlanetaria, MansaoLunar, FaseLunar, DeusaDoDia };
