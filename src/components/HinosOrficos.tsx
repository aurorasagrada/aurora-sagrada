import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book, ChevronDown, Feather, Sun, Moon, Star } from 'lucide-react';

// Dados estáticos dos Hinos Órficos para evitar problemas de carregamento
const hinosData = {
  hinos: [
    {
      numero: 1,
      titulo: "Hécate",
      pronuncia_titulo: "HE-ka-te",
      invocacao: "Ó Hécate, guardiã dos caminhos e senhora das encruzilhadas",
      hino: "Hécate, deusa dos três caminhos, guardiã das chaves místicas, senhora da magia e dos mistérios noturnos. Tu que conheces os segredos da terra, do mar e do céu, guia-nos através das trevas com tua luz divina. Ó poderosa Hécate, mãe dos espíritos e rainha das sombras, concede-nos sabedoria para navegar pelos mistérios da vida e da morte.",
      pedido: "Concede-nos proteção e sabedoria nos caminhos ocultos",
      pronuncia_guia: {
        dicas: "Enfatize as sílabas HE-ka-te com reverência",
        observacoes: "Pronuncie com tom solene e respeitoso"
      },
      contexto_ritualistico: {
        momento_ideal: "Lua nova ou minguante, preferencialmente à meia-noite",
        preparacao: "Acenda três velas pretas em formato triangular",
        altar: "Coloque chaves antigas, espelhos e cristais escuros"
      },
      correspondencias: {
        dia: "Sábado",
        hora: "Meia-noite",
        incenso: "Mirra",
        cor: "Preto, roxo",
        pedra: "Obsidiana, ônix",
        ervas: "Artemísia, cipreste, teixo"
      }
    },
    {
      numero: 2,
      titulo: "Prothyraia",
      pronuncia_titulo: "Pro-thy-RAI-a",
      invocacao: "Ó Prothyraia, guardiã dos portais sagrados",
      hino: "Prothyraia, tu que guardas as portas entre os mundos, protetora dos umbrais sagrados e guardiã dos mistérios iniciáticos. Ó divina porteira dos templos celestiais, abre para nós as portas da sabedoria e fecha aquelas que levam ao mal. Concede-nos passagem segura através dos portais da transformação espiritual.",
      pedido: "Protege nossos lares e abre os caminhos da sabedoria",
      pronuncia_guia: {
        dicas: "Acentue a sílaba RAI com força",
        observacoes: "Mantenha tom protetor e firme"
      },
      contexto_ritualistico: {
        momento_ideal: "Ao amanhecer ou entardecer",
        preparacao: "Coloque uma chave dourada no altar",
        altar: "Decore com flores brancas e incenso de sândalo"
      },
      correspondencias: {
        dia: "Quinta-feira",
        hora: "Aurora ou crepúsculo",
        incenso: "Sândalo",
        cor: "Dourado, branco",
        pedra: "Quartzo claro, citrino",
        ervas: "Louro, oliveira, jasmim"
      }
    },
    {
      numero: 3,
      titulo: "Noite",
      pronuncia_titulo: "NOI-te",
      invocacao: "Ó Noite primordial, mãe de todos os mistérios",
      hino: "Noite sagrada, tu que és a mãe primordial de todas as coisas, do teu ventre escuro nasceram as estrelas e os sonhos. Ó divina Noite, senhora do silêncio e da contemplação, envolve-nos em teu manto estrelado e revela-nos os segredos que só a escuridão pode ensinar. Concede-nos paz e visões proféticas em nossos sonhos.",
      pedido: "Concede-nos sonhos proféticos e descanso reparador",
      pronuncia_guia: {
        dicas: "Pronuncie com suavidade e reverência",
        observacoes: "Tom contemplativo e sereno"
      },
      contexto_ritualistico: {
        momento_ideal: "Durante a noite, especialmente em lua nova",
        preparacao: "Apague todas as luzes, use apenas velas azuis",
        altar: "Decore com tecidos escuros e cristais lunares"
      },
      correspondencias: {
        dia: "Segunda-feira",
        hora: "Após o pôr do sol",
        incenso: "Jasmim",
        cor: "Azul escuro, preto",
        pedra: "Pedra da lua, safira",
        ervas: "Papoula, violeta, murta"
      }
    },
    {
      numero: 4,
      titulo: "Céu",
      pronuncia_titulo: "CE-u",
      invocacao: "Ó Céu infinito, pai de todas as estrelas",
      hino: "Céu sagrado, tu que és o pai celestial e a abóbada infinita que nos protege, de ti emanam as influências divinas que governam nossos destinos. Ó glorioso Céu, senhor dos astros e das constelações, concede-nos tua bênção e permite que nossa alma se eleve até tuas alturas sublimes. Inspira-nos com tua grandeza infinita.",
      pedido: "Eleva nossa consciência às alturas celestiais",
      pronuncia_guia: {
        dicas: "Pronuncie com admiração e reverência",
        observacoes: "Tom elevado e inspirador"
      },
      contexto_ritualistico: {
        momento_ideal: "Ao meio-dia ou sob céu estrelado",
        preparacao: "Realize o ritual ao ar livre se possível",
        altar: "Use cristais azuis e incenso de olíbano"
      },
      correspondencias: {
        dia: "Domingo",
        hora: "Meio-dia",
        incenso: "Olíbano",
        cor: "Azul celeste, dourado",
        pedra: "Lápis-lazúli, safira",
        ervas: "Cedro, pinheiro, eucalipto"
      }
    },
    {
      numero: 5,
      titulo: "Éter",
      pronuncia_titulo: "E-ter",
      invocacao: "Ó Éter divino, essência primordial de todas as coisas",
      hino: "Éter sagrado, tu que és a substância sutil que permeia todo o universo, o sopro divino que anima todas as formas de vida. Ó quintessência celestial, através de ti os deuses se manifestam e os espíritos se comunicam. Purifica nossa essência e conecta-nos com as dimensões superiores da existência.",
      pedido: "Purifica nossa essência e conecta-nos com o divino",
      pronuncia_guia: {
        dicas: "Pronuncie com leveza e espiritualidade",
        observacoes: "Tom etéreo e transcendente"
      },
      contexto_ritualistico: {
        momento_ideal: "Durante meditação profunda",
        preparacao: "Use incenso de alta qualidade",
        altar: "Cristais transparentes e flores brancas"
      },
      correspondencias: {
        dia: "Quarta-feira",
        hora: "Variável conforme intuição",
        incenso: "Copal",
        cor: "Transparente, violeta",
        pedra: "Quartzo cristal, ametista",
        ervas: "Lavanda, alecrim, sálvia"
      }
    }
  ]
};

const HinosOrficos: React.FC = () => {
  const [expandedHino, setExpandedHino] = useState<number | null>(1);

  const toggleHino = (numero: number) => {
    setExpandedHino(expandedHino === numero ? null : numero);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent mb-4">
              🎵 Hinos Órficos Completos
            </h1>
            <p className="text-blue-200 text-lg">Invocações Sagradas, Correspondências e Contexto Ritual</p>
            <div className="flex items-center justify-center mt-4 space-x-4">
              <Book className="w-6 h-6 text-yellow-400" />
              <span className="text-blue-300">Tradição Órfica Autêntica</span>
              <Feather className="w-6 h-6 text-yellow-400" />
            </div>
          </motion.div>
        </div>

        <div className="space-y-4">
          {hinosData.hinos.map((hino, index) => (
            <motion.div
              key={hino.numero}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="aurora-card overflow-hidden"
            >
              <button
                onClick={() => toggleHino(hino.numero)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-blue-800/20 transition-colors"
              >
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-yellow-400 mr-4">{hino.numero}.</span>
                  <div>
                    <h2 className="text-2xl font-bold text-blue-100">{hino.titulo}</h2>
                    <p className="text-blue-300 italic">{hino.pronuncia_titulo}</p>
                  </div>
                </div>
                <motion.div 
                  animate={{ rotate: expandedHino === hino.numero ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-6 h-6 text-blue-300" />
                </motion.div>
              </button>

              <AnimatePresence>
                {expandedHino === hino.numero && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="px-6 pb-6"
                  >
                    <div className="border-t border-blue-700/50 pt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Coluna da Invocação */}
                      <div className="space-y-6">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <h4 className="font-bold text-yellow-300 text-lg mb-2 flex items-center">
                            <Star className="w-5 h-5 mr-2" />
                            Invocação
                          </h4>
                          <p className="text-blue-200 italic text-lg leading-relaxed">"{hino.invocacao}"</p>
                        </motion.div>
                        
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <h4 className="font-bold text-yellow-300 text-lg mb-2 flex items-center">
                            <Book className="w-5 h-5 mr-2" />
                            Hino Completo
                          </h4>
                          <p className="text-blue-200 leading-relaxed">{hino.hino}</p>
                        </motion.div>
                        
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <h4 className="font-bold text-yellow-300 text-lg mb-2 flex items-center">
                            <Sun className="w-5 h-5 mr-2" />
                            Pedido
                          </h4>
                          <p className="text-blue-200 font-semibold text-lg">"{hino.pedido}"</p>
                        </motion.div>
                        
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                        >
                          <h4 className="font-bold text-yellow-300 text-lg mb-2 flex items-center">
                            <Feather className="w-5 h-5 mr-2" />
                            Guia de Pronúncia
                          </h4>
                          <p className="text-sm text-blue-300 mb-2">{hino.pronuncia_guia.dicas}</p>
                          <p className="text-sm text-blue-300">{hino.pronuncia_guia.observacoes}</p>
                        </motion.div>
                      </div>

                      {/* Coluna das Correspondências */}
                      <div className="space-y-6">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 }}
                          className="aurora-inner-card p-4"
                        >
                          <h4 className="font-bold text-yellow-300 text-lg mb-3 flex items-center">
                            <Moon className="w-5 h-5 mr-2" />
                            Contexto Ritualístico
                          </h4>
                          <div className="text-sm text-blue-200 space-y-3">
                            <div>
                              <strong className="text-yellow-200">Momento Ideal:</strong>
                              <p className="mt-1">{hino.contexto_ritualistico.momento_ideal}</p>
                            </div>
                            <div>
                              <strong className="text-yellow-200">Preparação:</strong>
                              <p className="mt-1">{hino.contexto_ritualistico.preparacao}</p>
                            </div>
                            <div>
                              <strong className="text-yellow-200">Altar:</strong>
                              <p className="mt-1">{hino.contexto_ritualistico.altar}</p>
                            </div>
                          </div>
                        </motion.div>
                        
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.7 }}
                          className="aurora-inner-card p-4"
                        >
                          <h4 className="font-bold text-yellow-300 text-lg mb-3">Correspondências Mágicas</h4>
                          <div className="grid grid-cols-1 gap-3 text-sm text-blue-200">
                            <div className="flex justify-between items-center">
                              <span className="text-yellow-200 font-medium">📅 Dia:</span>
                              <span className="text-blue-100">{hino.correspondencias.dia}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-yellow-200 font-medium">🕐 Hora:</span>
                              <span className="text-blue-100">{hino.correspondencias.hora}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-yellow-200 font-medium">🔥 Incenso:</span>
                              <span className="text-blue-100">{hino.correspondencias.incenso}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-yellow-200 font-medium">🎨 Cores:</span>
                              <span className="text-blue-100">{hino.correspondencias.cor}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-yellow-200 font-medium">💎 Pedras:</span>
                              <span className="text-blue-100">{hino.correspondencias.pedra}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-yellow-200 font-medium">🌿 Ervas:</span>
                              <span className="text-blue-100">{hino.correspondencias.ervas}</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Rodapé informativo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center"
        >
          <div className="aurora-inner-card p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-yellow-300 mb-3">Sobre os Hinos Órficos</h3>
            <p className="text-blue-200 leading-relaxed">
              Os Hinos Órficos são uma coleção de 87 hinos religiosos da tradição órfica, 
              datados aproximadamente dos séculos II-III d.C. Estes textos sagrados eram 
              utilizados em rituais de iniciação e invocações divinas, preservando uma 
              tradição mística que conecta o praticante com as forças primordiais do cosmos.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HinosOrficos;
