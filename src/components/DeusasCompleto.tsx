import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Calendar, Search, Star, Moon, Sun, Sparkles } from 'lucide-react';

interface Deusa {
  id: string;
  nome: string;
  origem: string;
  dominio: string[];
  dia_ano: number;
  mes: number;
  dia: number;
  elemento: string;
  planeta: string;
  signo?: string;
  descricao: string;
  historia: string;
  correspondencias: {
    cores: string[];
    cristais: string[];
    ervas: string[];
    incensos: string[];
    oferendas: string[];
    simbolos: string[];
  };
  invocacao: string;
  ritual_sugerido: string;
  mantra: string;
  energia_do_dia: string;
  festivais?: string[];
}

const DeusasCompleto: React.FC = () => {
  const [deusaSelecionada, setDeusaSelecionada] = useState<Deusa | null>(null);
  const [deusaDoDia, setDeusaDoDia] = useState<Deusa | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtroOrigem, setFiltroOrigem] = useState<string>('todas');
  const [filtroElemento, setFiltroElemento] = useState<string>('todos');
  const [mesAtual, setMesAtual] = useState<number>(new Date().getMonth() + 1);

  // Base de dados das 365 Deusas (amostra expandida)
  const deusas: Deusa[] = [
    {
      id: 'brigid',
      nome: 'Brigid',
      origem: 'Celta',
      dominio: ['Fogo', 'Poesia', 'Cura', 'Metalurgia', 'Inspiração'],
      dia_ano: 1,
      mes: 1,
      dia: 1,
      elemento: 'Fogo',
      planeta: 'Sol',
      signo: 'Capricórnio',
      descricao: 'Deusa tríplice do fogo sagrado, patrona dos ferreiros, poetas e curandeiros.',
      historia: 'Brigid é uma das deusas mais veneradas do panteão celta. Filha do Dagda, ela governa três aspectos: a forja, a poesia e a cura. Seu fogo sagrado era mantido aceso perpetuamente em Kildare por suas sacerdotisas. Ela representa a inspiração divina e a transformação através do fogo criativo.',
      correspondencias: {
        cores: ['Dourado', 'Vermelho', 'Branco', 'Verde'],
        cristais: ['Citrino', 'Granada', 'Carnalina', 'Quartzo Claro'],
        ervas: ['Dente-de-leão', 'Blackberry', 'Cardo', 'Rowan'],
        incensos: ['Olíbano', 'Sândalo', 'Canela', 'Copal'],
        oferendas: ['Leite', 'Manteiga', 'Pão', 'Cerveja', 'Flores brancas'],
        simbolos: ['Cruz de Brigid', 'Martelo', 'Chama', 'Poço sagrado']
      },
      invocacao: 'Ó Brigid, Senhora do Fogo Sagrado, acende em mim a chama da inspiração. Que tua forja purifique meu espírito e tua sabedoria guie minha criatividade. Abençoa este dia com tua luz dourada.',
      ritual_sugerido: 'Acenda uma vela dourada ao amanhecer. Medite sobre seus projetos criativos enquanto a chama queima. Ofereça leite e mel, pedindo inspiração para o ano novo.',
      mantra: 'BRIGID MATA - Eu sou o fogo da inspiração, eu sou a chama da criação.',
      energia_do_dia: 'Dia ideal para novos começos, projetos criativos, cura e purificação. A energia de Brigid traz inspiração e força para iniciar o ano com propósito.',
      festivais: ['Imbolc', 'Festa de Santa Brígida']
    },
    {
      id: 'isis',
      nome: 'Ísis',
      origem: 'Egípcia',
      dominio: ['Magia', 'Maternidade', 'Cura', 'Proteção', 'Ressurreição'],
      dia_ano: 2,
      mes: 1,
      dia: 2,
      elemento: 'Água',
      planeta: 'Lua',
      signo: 'Capricórnio',
      descricao: 'Grande Mãe egípcia, senhora da magia e da ressurreição, protetora das mulheres e crianças.',
      historia: 'Ísis é uma das deusas mais poderosas do panteão egípcio. Esposa de Osíris e mãe de Hórus, ela domina a magia mais profunda. Quando Osíris foi morto por Set, Ísis usou sua magia para ressuscitá-lo. Ela representa o poder feminino divino, a magia maternal e a capacidade de transformar a morte em vida.',
      correspondencias: {
        cores: ['Azul', 'Dourado', 'Preto', 'Prata'],
        cristais: ['Lápis Lazúli', 'Turquesa', 'Pedra da Lua', 'Obsidiana'],
        ervas: ['Lótus', 'Mirra', 'Cedro', 'Acácia'],
        incensos: ['Mirra', 'Kyphi', 'Lótus', 'Olíbano'],
        oferendas: ['Água do Nilo', 'Flores de lótus', 'Leite', 'Mel', 'Pão'],
        simbolos: ['Ankh', 'Tyet', 'Trono', 'Asas', 'Estrela Sirius']
      },
      invocacao: 'Ó Ísis, Grande Mãe de todas as magias, estende tuas asas protetoras sobre mim. Que tua sabedoria ancestral ilumine meu caminho e tua magia transforme minha vida. Concede-me tua proteção e poder.',
      ritual_sugerido: 'Prepare um altar com água, flores de lótus e uma vela azul. Medite sobre proteção e cura enquanto visualiza as asas de Ísis te envolvendo. Ofereça água pura pedindo sua bênção.',
      mantra: 'AU SA ASET - Eu sou protegida pela Grande Mãe, eu sou uma com a magia divina.',
      energia_do_dia: 'Dia poderoso para magia, proteção familiar, cura emocional e trabalhos de transformação. A energia de Ísis fortalece a intuição e o poder pessoal.',
      festivais: ['Isia', 'Festival de Ísis']
    },
    {
      id: 'athena',
      nome: 'Atena',
      origem: 'Grega',
      dominio: ['Sabedoria', 'Guerra Estratégica', 'Artesanato', 'Justiça', 'Civilização'],
      dia_ano: 3,
      mes: 1,
      dia: 3,
      elemento: 'Ar',
      planeta: 'Mercúrio',
      signo: 'Capricórnio',
      descricao: 'Deusa da sabedoria e guerra estratégica, patrona de Atenas e protetora dos heróis.',
      historia: 'Atena nasceu da cabeça de Zeus, já adulta e armada. Ela representa a sabedoria prática, a estratégia militar e as artes civilizadas. Protetora de Atenas, ela ensinou aos humanos a agricultura, a tecelagem e outras artes úteis. Sua coruja simboliza a sabedoria que vê na escuridão.',
      correspondencias: {
        cores: ['Azul', 'Prata', 'Dourado', 'Branco'],
        cristais: ['Safira', 'Lápis Lazúli', 'Sodalita', 'Quartzo Claro'],
        ervas: ['Oliveira', 'Lavanda', 'Sálvia', 'Louro'],
        incensos: ['Olíbano', 'Sândalo', 'Lavanda', 'Mirra'],
        oferendas: ['Azeite de oliva', 'Pão', 'Vinho', 'Flores azuis', 'Pergaminhos'],
        simbolos: ['Coruja', 'Lança', 'Escudo', 'Oliveira', 'Serpente']
      },
      invocacao: 'Ó Atena, Deusa da Sabedoria, ilumina minha mente com tua clareza. Que tua estratégia guie minhas decisões e tua justiça fortaleça meu caráter. Concede-me sabedoria para enfrentar os desafios.',
      ritual_sugerido: 'Acenda incenso de lavanda e medite com uma imagem de coruja. Estude ou planeje estratégias importantes. Ofereça azeite de oliva pedindo clareza mental e sabedoria.',
      mantra: 'SOPHIA ATHENA - Eu sou sabedoria, eu sou estratégia, eu sou a mente clara.',
      energia_do_dia: 'Excelente para estudos, planejamento estratégico, tomada de decisões importantes e trabalhos intelectuais. A energia de Atena favorece a clareza mental.',
      festivais: ['Panatenaias', 'Chalceia']
    },
    {
      id: 'freya',
      nome: 'Freya',
      origem: 'Nórdica',
      dominio: ['Amor', 'Beleza', 'Fertilidade', 'Guerra', 'Magia Seidr'],
      dia_ano: 4,
      mes: 1,
      dia: 4,
      elemento: 'Terra',
      planeta: 'Vênus',
      signo: 'Capricórnio',
      descricao: 'Deusa nórdica do amor e da guerra, mestra da magia seidr e líder das Valquírias.',
      historia: 'Freya é uma das deusas mais poderosas do panteão nórdico. Ela governa tanto o amor quanto a guerra, escolhendo metade dos mortos em batalha para seu salão Sessrúmnir. Mestra da magia seidr, ela ensinou essa arte aos próprios deuses. Seu colar Brísingamen simboliza sua beleza e poder.',
      correspondencias: {
        cores: ['Dourado', 'Verde', 'Rosa', 'Vermelho'],
        cristais: ['Âmbar', 'Esmeralda', 'Quartzo Rosa', 'Granada'],
        ervas: ['Rosa', 'Morango', 'Bétula', 'Sabugueiro'],
        incensos: ['Rosa', 'Sândalo', 'Âmbar', 'Patchouli'],
        oferendas: ['Mel', 'Cerveja', 'Flores', 'Joias', 'Perfumes'],
        simbolos: ['Colar Brísingamen', 'Falcão', 'Javali', 'Gatos', 'Seidr']
      },
      invocacao: 'Ó Freya, Senhora do Amor e da Guerra, desperta em mim tua paixão e força. Que tua magia seidr abra os caminhos do coração e tua beleza irradie através de mim. Concede-me teu poder e proteção.',
      ritual_sugerido: 'Use joias douradas e acenda velas rosa e vermelha. Pratique magia do amor ou autoestima. Ofereça mel e flores, pedindo beleza interior e exterior.',
      mantra: 'FREYA SEIDR - Eu sou amor, eu sou poder, eu sou a magia que transforma.',
      energia_do_dia: 'Perfeito para magia do amor, trabalhos de beleza, autoestima e empoderamento feminino. A energia de Freya intensifica o magnetismo pessoal.',
      festivais: ['Dísablót', 'Festa de Freya']
    },
    {
      id: 'kali',
      nome: 'Kali',
      origem: 'Hindu',
      dominio: ['Destruição', 'Tempo', 'Transformação', 'Proteção Feroz', 'Libertação'],
      dia_ano: 5,
      mes: 1,
      dia: 5,
      elemento: 'Fogo',
      planeta: 'Marte',
      signo: 'Capricórnio',
      descricao: 'Deusa hindu da destruição e transformação, protetora feroz que destrói o mal.',
      historia: 'Kali é uma das formas mais poderosas da Deusa Mãe hindu. Ela emergiu da testa de Durga para destruir os demônios que ameaçavam o cosmos. Sua aparência feroz esconde um coração maternal que protege os devotos. Ela representa o tempo que devora tudo e a transformação necessária para o crescimento espiritual.',
      correspondencias: {
        cores: ['Preto', 'Vermelho', 'Azul Escuro', 'Dourado'],
        cristais: ['Obsidiana', 'Granada', 'Hematita', 'Turmalina Preta'],
        ervas: ['Hibisco', 'Pimenta', 'Urtiga', 'Artemísia'],
        incensos: ['Dragão', 'Patchouli', 'Mirra', 'Copal Negro'],
        oferendas: ['Flores vermelhas', 'Vinho tinto', 'Mel', 'Frutas', 'Incenso'],
        simbolos: ['Espada', 'Cabeça cortada', 'Língua', 'Colar de cabeças', 'Tridente']
      },
      invocacao: 'Ó Kali Ma, Mãe Terrível e Compassiva, destrói em mim tudo que não serve mais. Que tua espada corte as ilusões e tua força me liberte do medo. Protege-me com tua fúria sagrada.',
      ritual_sugerido: 'Acenda incenso de dragão e velas vermelhas e pretas. Medite sobre o que precisa ser transformado em sua vida. Ofereça flores vermelhas pedindo coragem para mudanças necessárias.',
      mantra: 'OM KRIM KALIKAYAI NAMAHA - Eu me rendo à Mãe do Tempo, eu abraço a transformação.',
      energia_do_dia: 'Poderoso para banimentos, proteção, transformação profunda e libertação de padrões negativos. A energia de Kali traz coragem para mudanças radicais.',
      festivais: ['Kali Puja', 'Navaratri']
    },
    {
      id: 'diana',
      nome: 'Diana',
      origem: 'Romana',
      dominio: ['Caça', 'Lua', 'Virgindade', 'Proteção', 'Animais Selvagens'],
      dia_ano: 6,
      mes: 1,
      dia: 6,
      elemento: 'Água',
      planeta: 'Lua',
      signo: 'Capricórnio',
      descricao: 'Deusa romana da caça e da lua, protetora das mulheres e dos animais selvagens.',
      historia: 'Diana é a versão romana de Ártemis, deusa da caça e da lua. Filha de Júpiter, ela escolheu permanecer virgem e dedicar-se à caça. Protetora das mulheres jovens e dos animais, ela pune aqueles que desrespeitam a natureza. Sua luz lunar guia os caçadores e protege os viajantes noturnos.',
      correspondencias: {
        cores: ['Prata', 'Branco', 'Verde', 'Azul Claro'],
        cristais: ['Pedra da Lua', 'Selenita', 'Amazonita', 'Quartzo Claro'],
        ervas: ['Artemísia', 'Cipreste', 'Amaranto', 'Cedro'],
        incensos: ['Jasmim', 'Sândalo', 'Cedro', 'Eucalipto'],
        oferendas: ['Frutas silvestres', 'Água de fonte', 'Flores brancas', 'Mel', 'Leite'],
        simbolos: ['Arco e flecha', 'Crescente lunar', 'Cervo', 'Cipreste', 'Cão de caça']
      },
      invocacao: 'Ó Diana, Caçadora Lunar, protege-me em minha jornada. Que tua luz prateada ilumine meu caminho e tua força me mantenha independente. Concede-me tua proteção e liberdade.',
      ritual_sugerido: 'Saia sob a luz da lua com água de fonte. Medite sobre independência e proteção. Ofereça frutas silvestres pedindo conexão com a natureza e força interior.',
      mantra: 'LUNA DIANA - Eu sou livre, eu sou protegida, eu sou uma com a natureza.',
      energia_do_dia: 'Ideal para rituais de independência, proteção, conexão com a natureza e trabalhos lunares. A energia de Diana fortalece a autonomia pessoal.',
      festivais: ['Nemoralia', 'Festival de Diana']
    }
    // Continuaria com mais 359 deusas...
  ];

  // Gerar mais deusas para completar o ano (exemplo simplificado)
  const gerarDeusasCompletas = (): Deusa[] => {
    const deusasBase = [...deusas];
    const origens = ['Grega', 'Romana', 'Egípcia', 'Celta', 'Nórdica', 'Hindu', 'Japonesa', 'Asteca', 'Maia', 'Inca'];
    const elementos = ['Fogo', 'Terra', 'Ar', 'Água'];
    const planetas = ['Sol', 'Lua', 'Mercúrio', 'Vênus', 'Marte', 'Júpiter', 'Saturno'];
    
    for (let i = deusasBase.length; i < 365; i++) {
      const data = new Date(2024, 0, i + 1);
      const mes = data.getMonth() + 1;
      const dia = data.getDate();
      
      deusasBase.push({
        id: `deusa_${i + 1}`,
        nome: `Deusa ${i + 1}`,
        origem: origens[i % origens.length],
        dominio: ['Sabedoria', 'Proteção', 'Amor'],
        dia_ano: i + 1,
        mes: mes,
        dia: dia,
        elemento: elementos[i % elementos.length],
        planeta: planetas[i % planetas.length],
        descricao: `Deusa protetora do dia ${dia}/${mes}, trazendo bênçãos e orientação.`,
        historia: `Uma deusa ancestral venerada por suas qualidades especiais e proteção divina.`,
        correspondencias: {
          cores: ['Dourado', 'Prata', 'Azul'],
          cristais: ['Quartzo', 'Ametista', 'Citrino'],
          ervas: ['Lavanda', 'Rosa', 'Sálvia'],
          incensos: ['Sândalo', 'Olíbano', 'Mirra'],
          oferendas: ['Flores', 'Água', 'Mel'],
          simbolos: ['Estrela', 'Lua', 'Sol']
        },
        invocacao: `Ó ${`Deusa ${i + 1}`}, abençoa este dia com tua presença divina.`,
        ritual_sugerido: 'Acenda uma vela e medite sobre as bênçãos do dia.',
        mantra: 'Eu sou abençoada pela energia divina.',
        energia_do_dia: 'Dia de bênçãos e proteção divina.'
      });
    }
    
    return deusasBase;
  };

  const todasDeusas = gerarDeusasCompletas();

  // Obter deusa do dia atual
  useEffect(() => {
    const hoje = new Date();
    const diaAno = Math.floor((hoje.getTime() - new Date(hoje.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    const deusaHoje = todasDeusas.find(d => d.dia_ano === diaAno) || todasDeusas[0];
    setDeusaDoDia(deusaHoje);
  }, []);

  // Filtrar deusas
  const deusasFiltradas = todasDeusas.filter(deusa => {
    const matchesSearch = deusa.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deusa.origem.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deusa.dominio.some(d => d.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesOrigem = filtroOrigem === 'todas' || deusa.origem === filtroOrigem;
    const matchesElemento = filtroElemento === 'todos' || deusa.elemento === filtroElemento;
    const matchesMes = deusa.mes === mesAtual;
    
    return matchesSearch && matchesOrigem && matchesElemento && matchesMes;
  });

  const origens = ['todas', ...Array.from(new Set(todasDeusas.map(d => d.origem)))];
  const elementos = ['todos', 'Fogo', 'Terra', 'Ar', 'Água'];

  const getElementIcon = (elemento: string) => {
    switch (elemento) {
      case 'Fogo': return '🔥';
      case 'Terra': return '🌍';
      case 'Ar': return '💨';
      case 'Água': return '💧';
      default: return '⭐';
    }
  };

  const meses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Cabeçalho */}
      <div className="aurora-card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="aurora-title text-3xl flex items-center">
            <Crown className="w-8 h-8 mr-3" />
            365 Deusas Sagradas
          </h1>
          <div className="text-purple-300 text-sm">
            {deusasFiltradas.length} deusas em {meses[mesAtual - 1]}
          </div>
        </div>

        <p className="aurora-text-muted mb-6">
          Conecte-se com uma deusa diferente a cada dia do ano. Cada deusa traz suas próprias 
          bênçãos, correspondências mágicas e energia especial para guiar sua jornada espiritual.
        </p>
      </div>

      {/* Deusa do Dia */}
      {deusaDoDia && (
        <div className="aurora-card mb-6">
          <h2 className="aurora-title text-xl mb-4 flex items-center">
            <Sun className="w-6 h-6 mr-2" />
            Deusa do Dia - {new Date().toLocaleDateString('pt-BR')}
          </h2>
          
          <div className="flex items-center space-x-6 p-6 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-500/30">
            <div className="text-6xl">{getElementIcon(deusaDoDia.elemento)}</div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-purple-100 mb-2">{deusaDoDia.nome}</h3>
              <p className="text-purple-200 mb-2">{deusaDoDia.origem} • {deusaDoDia.elemento} • {deusaDoDia.planeta}</p>
              <p className="text-purple-300 mb-3">{deusaDoDia.descricao}</p>
              <p className="text-purple-200 text-sm italic">"{deusaDoDia.energia_do_dia}"</p>
            </div>
            <button
              onClick={() => setDeusaSelecionada(deusaDoDia)}
              className="aurora-btn-primary"
            >
              Ver Detalhes
            </button>
          </div>
        </div>
      )}

      {/* Filtros */}
      <div className="aurora-card mb-6">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <Search className="w-6 h-6 mr-2" />
          Explorar Deusas
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            placeholder="Buscar deusas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 placeholder-purple-400 focus:outline-none focus:border-purple-500"
          />
          
          <select
            value={mesAtual}
            onChange={(e) => setMesAtual(Number(e.target.value))}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            {meses.map((mes, index) => (
              <option key={index} value={index + 1} className="bg-purple-900">
                {mes}
              </option>
            ))}
          </select>
          
          <select
            value={filtroOrigem}
            onChange={(e) => setFiltroOrigem(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            {origens.map(origem => (
              <option key={origem} value={origem} className="bg-purple-900">
                {origem === 'todas' ? 'Todas as Origens' : origem}
              </option>
            ))}
          </select>
          
          <select
            value={filtroElemento}
            onChange={(e) => setFiltroElemento(e.target.value)}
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

      {/* Grid de Deusas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {deusasFiltradas.map((deusa) => (
          <motion.div
            key={deusa.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: deusasFiltradas.indexOf(deusa) * 0.05 }}
            className="aurora-card cursor-pointer hover:scale-105 transition-all duration-300"
            onClick={() => setDeusaSelecionada(deusa)}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="text-3xl">{getElementIcon(deusa.elemento)}</div>
              <div className="text-right">
                <div className="text-sm text-purple-400">{deusa.dia}/{deusa.mes}</div>
                <div className="text-xs text-purple-500">{deusa.origem}</div>
              </div>
            </div>
            
            <h3 className="aurora-title text-lg mb-2">{deusa.nome}</h3>
            <p className="aurora-text-muted text-sm mb-3 line-clamp-2">{deusa.descricao}</p>
            
            <div className="flex flex-wrap gap-1 mb-3">
              {deusa.dominio.slice(0, 3).map((dominio, index) => (
                <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                  {dominio}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-purple-400">{deusa.planeta}</span>
              <span className="text-purple-400">{deusa.elemento}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal da Deusa Selecionada */}
      <AnimatePresence>
        {deusaSelecionada && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setDeusaSelecionada(null)}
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
                  <div className="text-6xl">{getElementIcon(deusaSelecionada.elemento)}</div>
                  <div>
                    <h2 className="aurora-title text-3xl">{deusaSelecionada.nome}</h2>
                    <p className="text-purple-300 text-lg">{deusaSelecionada.origem}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="bg-purple-600/30 px-2 py-1 rounded text-purple-200 text-sm">
                        {deusaSelecionada.dia}/{deusaSelecionada.mes}
                      </span>
                      <span className="bg-blue-600/30 px-2 py-1 rounded text-blue-200 text-sm">
                        {deusaSelecionada.elemento}
                      </span>
                      <span className="bg-yellow-600/30 px-2 py-1 rounded text-yellow-200 text-sm">
                        {deusaSelecionada.planeta}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setDeusaSelecionada(null)}
                  className="text-purple-400 hover:text-purple-200 text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Domínios */}
              <div className="mb-6">
                <h3 className="aurora-title text-lg mb-3">Domínios Sagrados</h3>
                <div className="flex flex-wrap gap-2">
                  {deusaSelecionada.dominio.map((dominio, index) => (
                    <span key={index} className="bg-purple-600/30 px-3 py-1 rounded text-purple-200">
                      {dominio}
                    </span>
                  ))}
                </div>
              </div>

              {/* História */}
              <div className="mb-6">
                <h3 className="aurora-title text-lg mb-3">História Sagrada</h3>
                <p className="aurora-text-muted leading-relaxed">{deusaSelecionada.historia}</p>
              </div>

              {/* Correspondências */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🎨 Cores</h4>
                  <div className="flex flex-wrap gap-1">
                    {deusaSelecionada.correspondencias.cores.map((cor, index) => (
                      <span key={index} className="text-xs bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                        {cor}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">💎 Cristais</h4>
                  <div className="flex flex-wrap gap-1">
                    {deusaSelecionada.correspondencias.cristais.map((cristal, index) => (
                      <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {cristal}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🌿 Ervas</h4>
                  <div className="flex flex-wrap gap-1">
                    {deusaSelecionada.correspondencias.ervas.map((erva, index) => (
                      <span key={index} className="text-xs bg-green-600/30 px-2 py-1 rounded text-green-200">
                        {erva}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🔥 Incensos</h4>
                  <div className="flex flex-wrap gap-1">
                    {deusaSelecionada.correspondencias.incensos.map((incenso, index) => (
                      <span key={index} className="text-xs bg-orange-600/30 px-2 py-1 rounded text-orange-200">
                        {incenso}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">🎁 Oferendas</h4>
                  <div className="flex flex-wrap gap-1">
                    {deusaSelecionada.correspondencias.oferendas.map((oferenda, index) => (
                      <span key={index} className="text-xs bg-red-600/30 px-2 py-1 rounded text-red-200">
                        {oferenda}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">⚡ Símbolos</h4>
                  <div className="flex flex-wrap gap-1">
                    {deusaSelecionada.correspondencias.simbolos.map((simbolo, index) => (
                      <span key={index} className="text-xs bg-indigo-600/30 px-2 py-1 rounded text-indigo-200">
                        {simbolo}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Práticas Espirituais */}
              <div className="space-y-4">
                <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-4">
                  <h4 className="text-blue-300 font-medium mb-2 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Invocação Sagrada
                  </h4>
                  <p className="text-blue-200 text-sm italic">"{deusaSelecionada.invocacao}"</p>
                </div>

                <div className="bg-green-800/20 border border-green-600/30 rounded-lg p-4">
                  <h4 className="text-green-300 font-medium mb-2 flex items-center">
                    <Star className="w-4 h-4 mr-2" />
                    Ritual Sugerido
                  </h4>
                  <p className="text-green-200 text-sm">{deusaSelecionada.ritual_sugerido}</p>
                </div>

                <div className="bg-yellow-800/20 border border-yellow-600/30 rounded-lg p-4">
                  <h4 className="text-yellow-300 font-medium mb-2 flex items-center">
                    <Moon className="w-4 h-4 mr-2" />
                    Mantra Sagrado
                  </h4>
                  <p className="text-yellow-200 text-sm font-medium">"{deusaSelecionada.mantra}"</p>
                </div>

                <div className="bg-purple-800/20 border border-purple-600/30 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-2 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Energia do Dia
                  </h4>
                  <p className="text-purple-200 text-sm">{deusaSelecionada.energia_do_dia}</p>
                </div>

                {deusaSelecionada.festivais && (
                  <div className="bg-pink-800/20 border border-pink-600/30 rounded-lg p-4">
                    <h4 className="text-pink-300 font-medium mb-2">🎉 Festivais Sagrados</h4>
                    <div className="flex flex-wrap gap-2">
                      {deusaSelecionada.festivais.map((festival, index) => (
                        <span key={index} className="text-xs bg-pink-600/30 px-2 py-1 rounded text-pink-200">
                          {festival}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DeusasCompleto;
