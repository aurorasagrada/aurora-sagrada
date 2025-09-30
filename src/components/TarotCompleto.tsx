import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Shuffle, Eye, BookOpen, Sparkles, Moon, Sun, Crown } from 'lucide-react';

interface CartaTarot {
  id: string;
  nome: string;
  numero?: number;
  arcano: 'maior' | 'menor';
  naipe?: 'copas' | 'espadas' | 'paus' | 'ouros';
  elemento?: string;
  planeta?: string;
  signo?: string;
  significado_direto: string[];
  significado_invertido: string[];
  correspondencias: {
    cristais: string[];
    ervas: string[];
    cores: string[];
    incensos: string[];
  };
  interpretacao_astrologica: string;
  conselho: string;
  simbolismo: string;
  imagem_descricao: string;
}

interface Spread {
  id: string;
  nome: string;
  descricao: string;
  posicoes: {
    numero: number;
    nome: string;
    significado: string;
  }[];
}

const TarotCompleto: React.FC = () => {
  const [cartaSelecionada, setCartaSelecionada] = useState<CartaTarot | null>(null);
  const [cartaDoDia, setCartaDoDia] = useState<CartaTarot | null>(null);
  const [spreadSelecionado, setSpreadSelecionado] = useState<string>('cruz_celta');
  const [cartasSpread, setCartasSpread] = useState<CartaTarot[]>([]);
  const [filtroArcano, setFiltroArcano] = useState<string>('todos');
  const [searchTerm, setSearchTerm] = useState('');

  // Base de dados completa do Tarot
  const cartasTarot: CartaTarot[] = [
    {
      id: 'o_louco',
      nome: 'O Louco',
      numero: 0,
      arcano: 'maior',
      elemento: 'Ar',
      planeta: 'Urano',
      signo: 'Aquário',
      significado_direto: ['Novos começos', 'Espontaneidade', 'Fé', 'Aventura', 'Potencial ilimitado'],
      significado_invertido: ['Imprudência', 'Falta de direção', 'Irresponsabilidade', 'Caos'],
      correspondencias: {
        cristais: ['Hematita', 'Turquesa', 'Ametista'],
        ervas: ['Ginkgo', 'Ginseng', 'Menta'],
        cores: ['Amarelo', 'Azul claro', 'Branco'],
        incensos: ['Lavanda', 'Eucalipto', 'Sândalo']
      },
      interpretacao_astrologica: 'Representa a energia uraniana de quebra de padrões e inovação. Conecta-se com Aquário na busca pela liberdade e originalidade.',
      conselho: 'Confie em sua intuição e dê o primeiro passo. Às vezes é preciso ser "louco" para alcançar o extraordinário.',
      simbolismo: 'O jovem caminhando em direção ao precipício simboliza a fé no desconhecido e a coragem de começar uma nova jornada.',
      imagem_descricao: 'Um jovem alegre caminha em direção a um precipício, carregando uma rosa branca e acompanhado de um cão branco.'
    },
    {
      id: 'o_mago',
      nome: 'O Mago',
      numero: 1,
      arcano: 'maior',
      elemento: 'Ar',
      planeta: 'Mercúrio',
      signo: 'Gêmeos',
      significado_direto: ['Manifestação', 'Poder pessoal', 'Habilidade', 'Concentração', 'Ação'],
      significado_invertido: ['Manipulação', 'Falta de energia', 'Confusão', 'Abusos de poder'],
      correspondencias: {
        cristais: ['Citrino', 'Quartzo claro', 'Ágata'],
        ervas: ['Manjericão', 'Lavanda', 'Alecrim'],
        cores: ['Amarelo', 'Vermelho', 'Branco'],
        incensos: ['Olíbano', 'Sândalo', 'Mirra']
      },
      interpretacao_astrologica: 'Mercúrio confere habilidades de comunicação e manifestação. A energia geminiana traz versatilidade e adaptabilidade.',
      conselho: 'Use seus talentos e recursos disponíveis. Você tem tudo o que precisa para manifestar seus desejos.',
      simbolismo: 'O mago com os quatro elementos na mesa representa o domínio sobre o mundo material através da vontade.',
      imagem_descricao: 'Um jovem mago aponta para o céu e para a terra, com os símbolos dos quatro naipes em sua mesa.'
    },
    {
      id: 'a_sacerdotisa',
      nome: 'A Sacerdotisa',
      numero: 2,
      arcano: 'maior',
      elemento: 'Água',
      planeta: 'Lua',
      signo: 'Câncer',
      significado_direto: ['Intuição', 'Mistério', 'Sabedoria interior', 'Feminino sagrado', 'Subconsciente'],
      significado_invertido: ['Segredos', 'Falta de intuição', 'Superficialidade', 'Desconexão interior'],
      correspondencias: {
        cristais: ['Pedra da Lua', 'Pérola', 'Selenita'],
        ervas: ['Jasmim', 'Íris', 'Artemísia'],
        cores: ['Azul', 'Prata', 'Branco'],
        incensos: ['Jasmim', 'Lótus', 'Mirra']
      },
      interpretacao_astrologica: 'A Lua governa a intuição e o subconsciente. Câncer traz proteção maternal e conexão emocional profunda.',
      conselho: 'Confie em sua intuição e busque respostas dentro de si. O conhecimento que procura já está em seu interior.',
      simbolismo: 'Sentada entre dois pilares, representa o equilíbrio entre consciente e inconsciente, revelado e oculto.',
      imagem_descricao: 'Uma mulher sábia sentada entre pilares preto e branco, com a lua aos seus pés e um véu estrelado atrás.'
    },
    {
      id: 'a_imperatriz',
      nome: 'A Imperatriz',
      numero: 3,
      arcano: 'maior',
      elemento: 'Terra',
      planeta: 'Vênus',
      signo: 'Touro',
      significado_direto: ['Fertilidade', 'Abundância', 'Natureza', 'Criatividade', 'Maternidade'],
      significado_invertido: ['Esterilidade', 'Dependência', 'Falta de crescimento', 'Bloqueios criativos'],
      correspondencias: {
        cristais: ['Esmeralda', 'Quartzo rosa', 'Jade'],
        ervas: ['Rosa', 'Violeta', 'Morango'],
        cores: ['Verde', 'Rosa', 'Dourado'],
        incensos: ['Rosa', 'Ylang-ylang', 'Patchouli']
      },
      interpretacao_astrologica: 'Vênus traz beleza, amor e abundância. Touro oferece estabilidade e conexão com a natureza.',
      conselho: 'Cultive seus projetos com paciência e amor. A abundância vem naturalmente quando nutrimos nossos sonhos.',
      simbolismo: 'Rodeada pela natureza exuberante, representa a força criativa feminina e a abundância da Terra.',
      imagem_descricao: 'Uma mulher coroada sentada em um trono, rodeada por natureza abundante e um campo de trigo dourado.'
    },
    {
      id: 'o_imperador',
      nome: 'O Imperador',
      numero: 4,
      arcano: 'maior',
      elemento: 'Fogo',
      planeta: 'Marte',
      signo: 'Áries',
      significado_direto: ['Autoridade', 'Estrutura', 'Liderança', 'Estabilidade', 'Poder'],
      significado_invertido: ['Tirania', 'Rigidez', 'Falta de disciplina', 'Abuso de autoridade'],
      correspondencias: {
        cristais: ['Rubi', 'Hematita', 'Granada'],
        ervas: ['Pimenta', 'Gengibre', 'Louro'],
        cores: ['Vermelho', 'Laranja', 'Dourado'],
        incensos: ['Dragão', 'Canela', 'Olíbano']
      },
      interpretacao_astrologica: 'Marte confere liderança e coragem. Áries traz iniciativa e força para estabelecer ordem.',
      conselho: 'Assuma a liderança de sua vida. Estabeleça estruturas sólidas e tome decisões com autoridade.',
      simbolismo: 'Sentado em um trono de pedra, representa a autoridade terrena e o poder de criar ordem no caos.',
      imagem_descricao: 'Um homem maduro sentado em um trono de pedra, segurando um cetro, com montanhas áridas ao fundo.'
    },
    {
      id: 'o_hierofante',
      nome: 'O Hierofante',
      numero: 5,
      arcano: 'maior',
      elemento: 'Terra',
      planeta: 'Vênus',
      signo: 'Touro',
      significado_direto: ['Tradição', 'Ensino', 'Espiritualidade', 'Conformidade', 'Instituições'],
      significado_invertido: ['Dogma', 'Rebelião', 'Não-conformidade', 'Ensinos falsos'],
      correspondencias: {
        cristais: ['Lápis lazúli', 'Safira', 'Turquesa'],
        ervas: ['Sálvia', 'Cedro', 'Hissopo'],
        cores: ['Azul', 'Púrpura', 'Dourado'],
        incensos: ['Olíbano', 'Mirra', 'Cedro']
      },
      interpretacao_astrologica: 'Vênus em Touro traz estabilidade aos ensinamentos. Representa a sabedoria tradicional e os valores estabelecidos.',
      conselho: 'Busque orientação em tradições sábias, mas adapte os ensinamentos à sua realidade pessoal.',
      simbolismo: 'Entre dois pilares sagrados, representa a ponte entre o divino e o humano através dos ensinamentos.',
      imagem_descricao: 'Um líder espiritual sentado entre pilares, abençoando dois discípulos ajoelhados diante dele.'
    },
    {
      id: 'os_amantes',
      nome: 'Os Amantes',
      numero: 6,
      arcano: 'maior',
      elemento: 'Ar',
      planeta: 'Mercúrio',
      signo: 'Gêmeos',
      significado_direto: ['Amor', 'Escolhas', 'União', 'Harmonia', 'Relacionamentos'],
      significado_invertido: ['Desarmonia', 'Escolhas ruins', 'Separação', 'Conflitos'],
      correspondencias: {
        cristais: ['Quartzo rosa', 'Esmeralda', 'Turmalina rosa'],
        ervas: ['Rosa', 'Jasmim', 'Lavanda'],
        cores: ['Rosa', 'Verde', 'Dourado'],
        incensos: ['Rosa', 'Jasmim', 'Ylang-ylang']
      },
      interpretacao_astrologica: 'Mercúrio em Gêmeos traz comunicação e escolhas. Representa a dualidade e a necessidade de união.',
      conselho: 'Faça escolhas baseadas no amor e na harmonia. Busque equilíbrio entre opostos.',
      simbolismo: 'O casal nu sob a bênção divina representa a união sagrada e as escolhas conscientes.',
      imagem_descricao: 'Um homem e uma mulher nus sob um anjo, com a Árvore do Conhecimento e a Árvore da Vida.'
    },
    {
      id: 'a_carruagem',
      nome: 'A Carruagem',
      numero: 7,
      arcano: 'maior',
      elemento: 'Água',
      planeta: 'Lua',
      signo: 'Câncer',
      significado_direto: ['Vitória', 'Determinação', 'Controle', 'Progresso', 'Força de vontade'],
      significado_invertido: ['Falta de controle', 'Derrota', 'Falta de direção', 'Agressividade'],
      correspondencias: {
        cristais: ['Pedra da lua', 'Amazonita', 'Calcita azul'],
        ervas: ['Camomila', 'Melissa', 'Lírio'],
        cores: ['Azul', 'Prata', 'Branco'],
        incensos: ['Jasmim', 'Eucalipto', 'Lótus']
      },
      interpretacao_astrologica: 'A Lua em Câncer traz proteção emocional e determinação maternal. Representa o controle através da intuição.',
      conselho: 'Mantenha o foco em seus objetivos e use sua força interior para superar obstáculos.',
      simbolismo: 'O guerreiro controlando esfinges opostas representa o domínio sobre forças contraditórias.',
      imagem_descricao: 'Um guerreiro coroado em uma carruagem puxada por duas esfinges, uma preta e uma branca.'
    }
  ];

  // Spreads de Tarot
  const spreads: Spread[] = [
    {
      id: 'carta_do_dia',
      nome: 'Carta do Dia',
      descricao: 'Uma carta para orientação diária',
      posicoes: [
        { numero: 1, nome: 'Orientação', significado: 'Energia e orientação para o dia' }
      ]
    },
    {
      id: 'tres_cartas',
      nome: 'Passado, Presente, Futuro',
      descricao: 'Visão temporal de uma situação',
      posicoes: [
        { numero: 1, nome: 'Passado', significado: 'Influências do passado' },
        { numero: 2, nome: 'Presente', significado: 'Situação atual' },
        { numero: 3, nome: 'Futuro', significado: 'Tendências futuras' }
      ]
    },
    {
      id: 'cruz_celta',
      nome: 'Cruz Celta',
      descricao: 'Spread completo para análise profunda',
      posicoes: [
        { numero: 1, nome: 'Situação Atual', significado: 'O que está acontecendo agora' },
        { numero: 2, nome: 'Desafio', significado: 'O que está cruzando seu caminho' },
        { numero: 3, nome: 'Passado Distante', significado: 'Fundação da situação' },
        { numero: 4, nome: 'Passado Recente', significado: 'Eventos recentes' },
        { numero: 5, nome: 'Possível Futuro', significado: 'O que pode acontecer' },
        { numero: 6, nome: 'Futuro Próximo', significado: 'O que vai acontecer em breve' },
        { numero: 7, nome: 'Sua Abordagem', significado: 'Como você está lidando' },
        { numero: 8, nome: 'Influências Externas', significado: 'Como outros veem' },
        { numero: 9, nome: 'Esperanças e Medos', significado: 'Seus sentimentos internos' },
        { numero: 10, nome: 'Resultado Final', significado: 'O resultado provável' }
      ]
    },
    {
      id: 'relacionamento',
      nome: 'Relacionamento',
      descricao: 'Análise de relacionamentos amorosos',
      posicoes: [
        { numero: 1, nome: 'Você', significado: 'Sua energia no relacionamento' },
        { numero: 2, nome: 'Parceiro', significado: 'Energia do parceiro' },
        { numero: 3, nome: 'Conexão', significado: 'A dinâmica entre vocês' },
        { numero: 4, nome: 'Desafios', significado: 'Obstáculos a superar' },
        { numero: 5, nome: 'Potencial', significado: 'Para onde o relacionamento pode ir' }
      ]
    }
  ];

  // Gerar carta do dia baseada na data atual
  useEffect(() => {
    const hoje = new Date();
    const seed = hoje.getDate() + hoje.getMonth() + hoje.getFullYear();
    const indice = seed % cartasTarot.length;
    setCartaDoDia(cartasTarot[indice]);
  }, []);

  // Filtrar cartas
  const cartasFiltradas = cartasTarot.filter(carta => {
    const matchesSearch = carta.nome.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesArcano = filtroArcano === 'todos' || carta.arcano === filtroArcano;
    return matchesSearch && matchesArcano;
  });

  // Embaralhar cartas para spread
  const embaralharCartas = () => {
    const spread = spreads.find(s => s.id === spreadSelecionado);
    if (!spread) return;

    const cartasEmbaralhadas = [...cartasTarot].sort(() => Math.random() - 0.5);
    setCartasSpread(cartasEmbaralhadas.slice(0, spread.posicoes.length));
  };

  const getArcanoIcon = (arcano: string) => {
    return arcano === 'maior' ? <Crown className="w-4 h-4 text-yellow-400" /> : <Star className="w-4 h-4 text-blue-400" />;
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Cabeçalho */}
      <div className="aurora-card mb-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="aurora-title text-3xl flex items-center">
            <Star className="w-8 h-8 mr-3" />
            Tarot Astrológico Completo
          </h1>
          <div className="text-purple-300 text-sm">
            {cartasFiltradas.length} cartas disponíveis
          </div>
        </div>

        <p className="aurora-text-muted mb-6">
          Explore o Tarot com correspondências astrológicas completas. Cada carta inclui 
          interpretações planetárias, correspondências mágicas e conselhos personalizados.
        </p>
      </div>

      {/* Carta do Dia */}
      {cartaDoDia && (
        <div className="aurora-card mb-6">
          <h2 className="aurora-title text-xl mb-4 flex items-center">
            <Sun className="w-6 h-6 mr-2" />
            Carta do Dia
          </h2>
          
          <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-lg border border-yellow-500/30">
            <div className="text-6xl">{getArcanoIcon(cartaDoDia.arcano)}</div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-yellow-200 mb-2">{cartaDoDia.nome}</h3>
              <p className="text-yellow-100 mb-2">{cartaDoDia.conselho}</p>
              <div className="flex items-center space-x-4 text-sm">
                {cartaDoDia.planeta && (
                  <span className="bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                    {cartaDoDia.planeta}
                  </span>
                )}
                {cartaDoDia.signo && (
                  <span className="bg-orange-600/30 px-2 py-1 rounded text-orange-200">
                    {cartaDoDia.signo}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={() => setCartaSelecionada(cartaDoDia)}
              className="aurora-btn-secondary"
            >
              Ver Detalhes
            </button>
          </div>
        </div>
      )}

      {/* Spreads de Tarot */}
      <div className="aurora-card mb-6">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <Shuffle className="w-6 h-6 mr-2" />
          Spreads de Tarot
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
            onClick={embaralharCartas}
            className="aurora-btn-primary flex items-center"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Embaralhar Cartas
          </button>
        </div>

        {cartasSpread.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {cartasSpread.map((carta, index) => {
              const spread = spreads.find(s => s.id === spreadSelecionado);
              const posicao = spread?.posicoes[index];
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-purple-800/30 rounded-lg p-4 cursor-pointer hover:bg-purple-700/30 transition-colors"
                  onClick={() => setCartaSelecionada(carta)}
                >
                  <div className="text-center mb-2">
                    <div className="text-2xl mb-2">{getArcanoIcon(carta.arcano)}</div>
                    <h4 className="text-sm font-medium text-purple-200">{posicao?.nome}</h4>
                    <p className="text-xs text-purple-400 mb-2">{posicao?.significado}</p>
                  </div>
                  
                  <div className="text-center">
                    <h5 className="text-sm font-bold text-purple-100">{carta.nome}</h5>
                    <p className="text-xs text-purple-300 mt-1">
                      {carta.significado_direto[0]}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Biblioteca de Cartas */}
      <div className="aurora-card mb-6">
        <h2 className="aurora-title text-xl mb-4 flex items-center">
          <BookOpen className="w-6 h-6 mr-2" />
          Biblioteca de Cartas
        </h2>
        
        {/* Filtros */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Buscar cartas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                       text-purple-200 placeholder-purple-400 focus:outline-none focus:border-purple-500"
            />
          </div>
          
          <select
            value={filtroArcano}
            onChange={(e) => setFiltroArcano(e.target.value)}
            className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-lg 
                     text-purple-200 focus:outline-none focus:border-purple-500"
          >
            <option value="todos">Todos os Arcanos</option>
            <option value="maior">Arcanos Maiores</option>
            <option value="menor">Arcanos Menores</option>
          </select>
        </div>

        {/* Grid de Cartas */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {cartasFiltradas.map((carta) => (
            <motion.div
              key={carta.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-purple-800/30 rounded-lg p-4 cursor-pointer hover:bg-purple-700/30 transition-all duration-300 hover:scale-105"
              onClick={() => setCartaSelecionada(carta)}
            >
              <div className="text-center">
                <div className="text-3xl mb-2">{getArcanoIcon(carta.arcano)}</div>
                <h3 className="text-sm font-bold text-purple-100 mb-1">{carta.nome}</h3>
                {carta.numero !== undefined && (
                  <p className="text-xs text-purple-400 mb-2">#{carta.numero}</p>
                )}
                <div className="flex flex-wrap gap-1 justify-center">
                  {carta.planeta && (
                    <span className="text-xs bg-purple-600/30 px-1 py-0.5 rounded text-purple-200">
                      {carta.planeta}
                    </span>
                  )}
                  {carta.signo && (
                    <span className="text-xs bg-blue-600/30 px-1 py-0.5 rounded text-blue-200">
                      {carta.signo}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal da Carta Selecionada */}
      <AnimatePresence>
        {cartaSelecionada && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setCartaSelecionada(null)}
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
                  <div className="text-6xl">{getArcanoIcon(cartaSelecionada.arcano)}</div>
                  <div>
                    <h2 className="aurora-title text-3xl">{cartaSelecionada.nome}</h2>
                    {cartaSelecionada.numero !== undefined && (
                      <p className="text-purple-300">Arcano #{cartaSelecionada.numero}</p>
                    )}
                    <div className="flex items-center space-x-2 mt-2">
                      <span className="bg-purple-600/30 px-2 py-1 rounded text-purple-200 text-sm">
                        {cartaSelecionada.arcano === 'maior' ? 'Arcano Maior' : 'Arcano Menor'}
                      </span>
                      {cartaSelecionada.elemento && (
                        <span className="bg-blue-600/30 px-2 py-1 rounded text-blue-200 text-sm">
                          {cartaSelecionada.elemento}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setCartaSelecionada(null)}
                  className="text-purple-400 hover:text-purple-200 text-2xl"
                >
                  ✕
                </button>
              </div>

              {/* Correspondências Astrológicas */}
              {(cartaSelecionada.planeta || cartaSelecionada.signo) && (
                <div className="bg-blue-800/20 border border-blue-600/30 rounded-lg p-4 mb-6">
                  <h3 className="text-blue-300 font-medium mb-3 flex items-center">
                    <Star className="w-5 h-5 mr-2" />
                    Correspondências Astrológicas
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cartaSelecionada.planeta && (
                      <div>
                        <span className="text-blue-400 font-medium">Planeta:</span>
                        <p className="text-blue-200">{cartaSelecionada.planeta}</p>
                      </div>
                    )}
                    {cartaSelecionada.signo && (
                      <div>
                        <span className="text-blue-400 font-medium">Signo:</span>
                        <p className="text-blue-200">{cartaSelecionada.signo}</p>
                      </div>
                    )}
                  </div>
                  <div className="mt-4">
                    <span className="text-blue-400 font-medium">Interpretação Astrológica:</span>
                    <p className="text-blue-200 text-sm mt-1">{cartaSelecionada.interpretacao_astrologica}</p>
                  </div>
                </div>
              )}

              {/* Significados */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-800/20 rounded-lg p-4">
                  <h4 className="text-green-300 font-medium mb-3">Significado Direto</h4>
                  <ul className="space-y-1">
                    {cartaSelecionada.significado_direto.map((significado, index) => (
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
                    {cartaSelecionada.significado_invertido.map((significado, index) => (
                      <li key={index} className="text-red-200 text-sm flex items-center">
                        <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                        {significado}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Correspondências Mágicas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">Cristais</h4>
                  <div className="flex flex-wrap gap-2">
                    {cartaSelecionada.correspondencias.cristais.map((cristal, index) => (
                      <span key={index} className="text-xs bg-purple-600/30 px-2 py-1 rounded text-purple-200">
                        {cristal}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">Ervas</h4>
                  <div className="flex flex-wrap gap-2">
                    {cartaSelecionada.correspondencias.ervas.map((erva, index) => (
                      <span key={index} className="text-xs bg-green-600/30 px-2 py-1 rounded text-green-200">
                        {erva}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">Cores</h4>
                  <div className="flex flex-wrap gap-2">
                    {cartaSelecionada.correspondencias.cores.map((cor, index) => (
                      <span key={index} className="text-xs bg-yellow-600/30 px-2 py-1 rounded text-yellow-200">
                        {cor}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-800/20 rounded-lg p-4">
                  <h4 className="text-purple-300 font-medium mb-3">Incensos</h4>
                  <div className="flex flex-wrap gap-2">
                    {cartaSelecionada.correspondencias.incensos.map((incenso, index) => (
                      <span key={index} className="text-xs bg-orange-600/30 px-2 py-1 rounded text-orange-200">
                        {incenso}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Conselho e Simbolismo */}
              <div className="space-y-4">
                <div className="bg-yellow-800/20 border border-yellow-600/30 rounded-lg p-4">
                  <h4 className="text-yellow-300 font-medium mb-2 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Conselho
                  </h4>
                  <p className="text-yellow-200 text-sm">{cartaSelecionada.conselho}</p>
                </div>

                <div className="bg-indigo-800/20 border border-indigo-600/30 rounded-lg p-4">
                  <h4 className="text-indigo-300 font-medium mb-2 flex items-center">
                    <Eye className="w-4 h-4 mr-2" />
                    Simbolismo
                  </h4>
                  <p className="text-indigo-200 text-sm mb-3">{cartaSelecionada.simbolismo}</p>
                  <p className="text-indigo-300 text-xs italic">{cartaSelecionada.imagem_descricao}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TarotCompleto;
