import React, { useState } from 'react';

interface Hino {
  numero: number;
  titulo: string;
  divindade: string;
  categoria: string;
  correspondencias: {
    dia: string;
    hora: string;
    incenso: string;
    cor: string;
    metal: string;
    pedra: string;
  };
  textos: {
    portugues: string;
    grego: string;
    pronuncia: string;
  };
  invocacao: string;
}

const HinosFuncionais: React.FC = () => {
  const [selectedHino, setSelectedHino] = useState<Hino | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [currentLanguage, setCurrentLanguage] = useState<'portugues' | 'grego' | 'pronuncia'>('portugues');

  // Base de dados dos Hinos Órficos
  const hinos: Hino[] = [
    {
      numero: 1,
      titulo: "Hino a Hécate",
      divindade: "Hécate",
      categoria: "Divindades Ctônicas",
      correspondencias: {
        dia: "Sábado",
        hora: "Meia-noite",
        incenso: "Mirra e Cipreste",
        cor: "Negro e Vermelho",
        metal: "Ferro",
        pedra: "Obsidiana"
      },
      textos: {
        portugues: "Invoco Hécate das encruzilhadas, guardiã dos mistérios,\nSenhora da magia e dos caminhos ocultos,\nTu que portas as chaves dos mundos,\nVem a mim com tua sabedoria ancestral.",
        grego: "Κλῄζω σε Ἑκάτη τριοδῖτι, φύλαξ μυστηρίων,\nΔέσποινα μαγείας καὶ κρυπτῶν ὁδῶν,\nΣὺ ἡ φέρουσα κλεῖδας κόσμων,\nἜλθε πρός με σὺν σοφίᾳ ἀρχαίᾳ.",
        pronuncia: "Klízo se Hekáte triodíti, fýlax mysteríon,\nDéspoina mageías kai kryptón hodón,\nSy he férousa kleídas kósmon,\nÉlthe prós me syn sofía arkhaía."
      },
      invocacao: "Hécate, Senhora das Encruzilhadas, que tua luz ilumine meus caminhos ocultos e tua sabedoria guie meus passos nos mistérios da vida."
    },
    {
      numero: 2,
      titulo: "Hino a Prothyraia",
      divindade: "Prothyraia",
      categoria: "Divindades Protetoras",
      correspondencias: {
        dia: "Segunda-feira",
        hora: "Aurora",
        incenso: "Olíbano e Louro",
        cor: "Branco e Dourado",
        metal: "Prata",
        pedra: "Quartzo Branco"
      },
      textos: {
        portugues: "Salve Prothyraia, guardiã dos portais,\nTu que abres as portas do sagrado,\nProtetora dos umbrais e passagens,\nConcede-me segurança em minhas jornadas.",
        grego: "Χαῖρε Προθυραία, φύλαξ πυλῶν,\nΣὺ ἡ ἀνοίγουσα θύρας ἱεροῦ,\nΠροστάτις οὐδῶν καὶ διόδων,\nΔός μοι ἀσφάλειαν ἐν ὁδοιπορίαις.",
        pronuncia: "Khaíre Prothyraía, fýlax pylón,\nSy he anoígousa thýras hieroú,\nProstátis oudón kai diódón,\nDós moi asfáleian en hodoiporíais."
      },
      invocacao: "Prothyraia, Guardiã dos Portais, que tua proteção me acompanhe em todas as passagens e transformações da vida."
    },
    {
      numero: 3,
      titulo: "Hino à Noite",
      divindade: "Nyx (Noite)",
      categoria: "Divindades Primordiais",
      correspondencias: {
        dia: "Todos os dias",
        hora: "Crepúsculo",
        incenso: "Sândalo e Jasmim",
        cor: "Negro e Azul Escuro",
        metal: "Chumbo",
        pedra: "Ônix"
      },
      textos: {
        portugues: "Ó Noite venerável, mãe de todas as coisas,\nTu que trazes o descanso e os sonhos,\nReveladora de mistérios ocultos,\nEnvolve-me em teu manto estrelado.",
        grego: "Ὦ Νὺξ σεβαστή, μήτηρ πάντων,\nΣὺ ἡ φέρουσα ἀνάπαυσιν καὶ ὀνείρατα,\nἈποκαλύπτρια κρυπτῶν μυστηρίων,\nΠερίβαλέ με ἐν πέπλῳ ἀστερώδει.",
        pronuncia: "Ó Nyx sebasté, méter pánton,\nSy he férousa anápausin kai oneírata,\nApokalýptria kryptón mysteríon,\nPeríbalé me en péplō asteródei."
      },
      invocacao: "Noite Sagrada, Mãe Primordial, que teus mistérios se revelem em meus sonhos e tua paz habite meu coração."
    },
    {
      numero: 4,
      titulo: "Hino ao Céu",
      divindade: "Ouranos (Céu)",
      categoria: "Divindades Primordiais",
      correspondencias: {
        dia: "Domingo",
        hora: "Meio-dia",
        incenso: "Olíbano e Cedro",
        cor: "Azul Celeste e Branco",
        metal: "Ouro",
        pedra: "Safira"
      },
      textos: {
        portugues: "Salve Ouranos, pai celeste e eterno,\nAbóbada infinita que tudo abarca,\nSenhor das estrelas e dos ventos,\nInspira-me com tua grandeza cósmica.",
        grego: "Χαῖρε Οὐρανέ, πάτερ οὐράνιε καὶ αἰώνιε,\nΚαμάρα ἄπειρος ἡ πάντα περιέχουσα,\nΚύριε ἄστρων καὶ ἀνέμων,\nἘμπνευσόν με μεγαλειότητι κοσμικῇ.",
        pronuncia: "Khaíre Ourané, páter ouránie kai aiṓnie,\nKamára ápeiros he pánta periékhousa,\nKýrie ástron kai anémon,\nEmpneusón me megaleióti kosmikē."
      },
      invocacao: "Ouranos, Pai Celeste, que tua vastidão inspire minha alma e tua eternidade guie meu espírito."
    },
    {
      numero: 5,
      titulo: "Hino ao Éter",
      divindade: "Aither (Éter)",
      categoria: "Elementos Primordiais",
      correspondencias: {
        dia: "Quarta-feira",
        hora: "Nascer do Sol",
        incenso: "Copal e Benjoim",
        cor: "Violeta e Dourado",
        metal: "Platina",
        pedra: "Ametista"
      },
      textos: {
        portugues: "Ó Éter luminoso, substância divina,\nTu que permeias todo o cosmos,\nEssência sutil que une os mundos,\nEleva minha consciência às alturas.",
        grego: "Ὦ Αἰθὴρ φωτεινέ, οὐσία θεία,\nΣὺ ὁ διαπερῶν πάντα τὸν κόσμον,\nΟὐσία λεπτὴ ἡ ἑνοῦσα κόσμους,\nἌνελε συνείδησίν μου εἰς ὕψη.",
        pronuncia: "Ó Aithér fōteiné, ousía theía,\nSy ho diaperón pánta ton kósmon,\nOusía leptē he henoúsa kósmous,\nÁnele syneídēsín mou eis ýpsē."
      },
      invocacao: "Éter Divino, Substância Primordial, que tua luz sutil ilumine minha mente e eleve meu ser às esferas superiores."
    },
    {
      numero: 6,
      titulo: "Hino a Protogonos",
      divindade: "Protogonos",
      categoria: "Divindades Primordiais",
      correspondencias: {
        dia: "Terça-feira",
        hora: "Primeira luz",
        incenso: "Rosa e Canela",
        cor: "Dourado e Rosa",
        metal: "Ouro",
        pedra: "Diamante"
      },
      textos: {
        portugues: "Salve Protogonos, primeiro nascido,\nLuz primordial que rompe as trevas,\nSemente de toda criação,\nDesperta em mim o fogo criador.",
        grego: "Χαῖρε Πρωτόγονε, πρῶτος γεννηθείς,\nΦῶς πρωτόγονον τὸ διασκεδάννυον σκότος,\nΣπέρμα πάσης κτίσεως,\nἔγειρον ἐν ἐμοὶ πῦρ δημιουργόν.",
        pronuncia: "Khaíre Prōtógone, prōtos gennētheís,\nPhōs prōtógonon to diaskedánnyon skótos,\nSpérma pásēs ktíseōs,\nÉgeiron en emoì pŷr dēmiourgón."
      },
      invocacao: "Protogonos, Primeiro Nascido, que tua luz primordial desperte em mim o poder criador e a força da manifestação."
    },
    {
      numero: 7,
      titulo: "Hino às Estrelas",
      divindade: "Astra (Estrelas)",
      categoria: "Corpos Celestes",
      correspondencias: {
        dia: "Todos os dias",
        hora: "Noite",
        incenso: "Mirra e Estoraque",
        cor: "Azul Escuro e Prata",
        metal: "Prata",
        pedra: "Estrela de Safira"
      },
      textos: {
        portugues: "Ó Estrelas eternas, luzes do firmamento,\nGuias dos navegantes e dos sábios,\nTestemunhas silenciosas do tempo,\nIluminai meu caminho com vossa sabedoria.",
        grego: "Ὦ Ἄστρα αἰώνια, φῶτα στερεώματος,\nἩγεμόνες ναυτῶν καὶ σοφῶν,\nΜάρτυρες σιωπηλοὶ χρόνου,\nΦωτίσατε ὁδόν μου σοφίᾳ ὑμετέρᾳ.",
        pronuncia: "Ó Ástra aiṓnia, phōta stereṓmatos,\nHēgemónes nautōn kai sophōn,\nMártyres siōpēloì khrónou,\nPhōtísate hodón mou sophíā hymetérā."
      },
      invocacao: "Estrelas Eternas, Luzes Celestiais, que vossa sabedoria cósmica guie meus passos e ilumine meu destino."
    },
    {
      numero: 8,
      titulo: "Hino a Hélio",
      divindade: "Helios (Sol)",
      categoria: "Corpos Celestes",
      correspondencias: {
        dia: "Domingo",
        hora: "Meio-dia",
        incenso: "Olíbano e Louro",
        cor: "Dourado e Laranja",
        metal: "Ouro",
        pedra: "Topázio"
      },
      textos: {
        portugues: "Salve Hélio, senhor da luz dourada,\nCocheiro do carro solar flamejante,\nTu que trazes vida e energia,\nAquece meu coração com tua força.",
        grego: "Χαῖρε Ἥλιε, κύριε φωτὸς χρυσοῦ,\nἩνίοχε ἅρματος ἡλιακοῦ φλογώδους,\nΣὺ ὁ φέρων ζωὴν καὶ ἐνέργειαν,\nΘέρμανόν μου καρδίαν δυνάμει σῇ.",
        pronuncia: "Khaíre Hélie, kýrie phōtòs khrysoû,\nHēníokhe hármatos hēliakoû phlogṓdous,\nSy ho phérōn zōḕn kai enérgeian,\nThérmanón mou kardían dynámei sē."
      },
      invocacao: "Hélio, Senhor Solar, que tua luz dourada ilumine minha alma e tua energia vital fortaleça meu espírito."
    },
    {
      numero: 9,
      titulo: "Hino a Selene",
      divindade: "Selene (Lua)",
      categoria: "Corpos Celestes",
      correspondencias: {
        dia: "Segunda-feira",
        hora: "Meia-noite",
        incenso: "Jasmim e Sândalo",
        cor: "Prateado e Azul",
        metal: "Prata",
        pedra: "Pedra da Lua"
      },
      textos: {
        portugues: "Ó Selene, rainha da noite prateada,\nTu que governas as marés e os ciclos,\nSenhora dos mistérios lunares,\nRevela-me os segredos da intuição.",
        grego: "Ὦ Σελήνη, βασίλισσα νυκτὸς ἀργυρᾶς,\nΣὺ ἡ κυβερνῶσα παλίρροιας καὶ κύκλους,\nΔέσποινα μυστηρίων σεληνιακῶν,\nἈποκάλυψόν μοι μυστήρια διαισθήσεως.",
        pronuncia: "Ó Selénē, basílissa nyktòs argyras,\nSy hē kybernōsa palírroias kai kýklous,\nDéspoina mystērίōn selēniakōn,\nApokalýpsón moi mystéria diaistḗseōs."
      },
      invocacao: "Selene, Rainha Lunar, que tua luz prateada desperte minha intuição e teus ciclos harmonizem minha alma."
    },
    {
      numero: 10,
      titulo: "Hino à Natureza",
      divindade: "Physis (Natureza)",
      categoria: "Forças Naturais",
      correspondencias: {
        dia: "Sexta-feira",
        hora: "Primavera",
        incenso: "Patchouli e Vetiver",
        cor: "Verde e Marrom",
        metal: "Cobre",
        pedra: "Esmeralda"
      },
      textos: {
        portugues: "Salve Natureza, mãe de todas as criaturas,\nTu que teces a teia da vida,\nFonte inesgotável de sabedoria,\nEnsina-me os ritmos da Terra.",
        grego: "Χαῖρε Φύσι, μήτηρ πάντων ζῴων,\nΣὺ ἡ ὑφαίνουσα ἱστὸν ζωῆς,\nΠηγὴ ἀνεξάντλητος σοφίας,\nΔίδαξόν με ῥυθμοὺς Γῆς.",
        pronuncia: "Khaíre Phýsi, méter pántōn zṓōn,\nSy hē hyfaínousa històn zōês,\nPēgḕ anexántlētos sophías,\nDídaxón me rhytmoùs Gês."
      },
      invocacao: "Natureza Sagrada, Mãe Universal, que tua sabedoria ancestral me conecte aos ritmos da Terra e aos ciclos da vida."
    }
  ];

  const categories = [
    'todos',
    'Divindades Primordiais',
    'Corpos Celestes',
    'Divindades Ctônicas',
    'Divindades Protetoras',
    'Elementos Primordiais',
    'Forças Naturais'
  ];

  const filteredHinos = hinos.filter(hino => {
    const matchesSearch = hino.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hino.divindade.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todos' || hino.categoria === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const languageLabels = {
    portugues: 'Português',
    grego: 'Grego Antigo',
    pronuncia: 'Pronúncia'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            🎵 HINOS ÓRFICOS
          </h1>
          <p className="text-purple-200 text-lg">Coleção Sagrada dos Mistérios Órficos</p>
        </div>

        {/* Filtros */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Buscar hinos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 bg-purple-800/40 border border-purple-500/30 rounded-lg text-purple-100 placeholder-purple-400 focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 bg-purple-800/40 border border-purple-500/30 rounded-lg text-purple-100 focus:outline-none focus:border-purple-400"
              >
                {categories.map(category => (
                  <option key={category} value={category} className="bg-purple-900">
                    {category === 'todos' ? 'Todas as Categorias' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de Hinos */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredHinos.map(hino => (
                <div
                  key={hino.numero}
                  onClick={() => setSelectedHino(hino)}
                  className={`bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-4 cursor-pointer transition-all hover:border-purple-400/50 ${
                    selectedHino?.numero === hino.numero ? 'border-purple-400 bg-purple-800/20' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-purple-400 text-sm font-medium">#{hino.numero}</span>
                    <span className="text-purple-300 text-xs">{hino.categoria}</span>
                  </div>
                  
                  <h3 className="text-purple-100 font-bold text-lg mb-2">{hino.titulo}</h3>
                  <p className="text-purple-200 text-sm mb-3">{hino.divindade}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-purple-400">Dia:</span>
                      <span className="text-purple-200 ml-1">{hino.correspondencias.dia}</span>
                    </div>
                    <div>
                      <span className="text-purple-400">Incenso:</span>
                      <span className="text-purple-200 ml-1">{hino.correspondencias.incenso}</span>
                    </div>
                    <div>
                      <span className="text-purple-400">Cor:</span>
                      <span className="text-purple-200 ml-1">{hino.correspondencias.cor}</span>
                    </div>
                    <div>
                      <span className="text-purple-400">Pedra:</span>
                      <span className="text-purple-200 ml-1">{hino.correspondencias.pedra}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Painel de Detalhes */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 sticky top-4">
              {selectedHino ? (
                <>
                  <h3 className="text-2xl font-bold text-purple-100 mb-4">
                    {selectedHino.titulo}
                  </h3>
                  
                  <div className="mb-6">
                    <h4 className="text-purple-300 font-medium mb-2">👑 Divindade</h4>
                    <p className="text-purple-100 text-lg">{selectedHino.divindade}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-purple-300 font-medium mb-2">📜 Correspondências Rituais</h4>
                    <div className="space-y-2 text-sm">
                      <div><span className="text-purple-400">Dia:</span> <span className="text-purple-200">{selectedHino.correspondencias.dia}</span></div>
                      <div><span className="text-purple-400">Hora:</span> <span className="text-purple-200">{selectedHino.correspondencias.hora}</span></div>
                      <div><span className="text-purple-400">Incenso:</span> <span className="text-purple-200">{selectedHino.correspondencias.incenso}</span></div>
                      <div><span className="text-purple-400">Cor:</span> <span className="text-purple-200">{selectedHino.correspondencias.cor}</span></div>
                      <div><span className="text-purple-400">Metal:</span> <span className="text-purple-200">{selectedHino.correspondencias.metal}</span></div>
                      <div><span className="text-purple-400">Pedra:</span> <span className="text-purple-200">{selectedHino.correspondencias.pedra}</span></div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex gap-2 mb-3">
                      {Object.keys(languageLabels).map(lang => (
                        <button
                          key={lang}
                          onClick={() => setCurrentLanguage(lang as any)}
                          className={`px-3 py-1 rounded text-sm transition-colors ${
                            currentLanguage === lang
                              ? 'bg-purple-600 text-white'
                              : 'bg-purple-600/20 text-purple-200 hover:bg-purple-600/40'
                          }`}
                        >
                          {languageLabels[lang as keyof typeof languageLabels]}
                        </button>
                      ))}
                    </div>
                    
                    <div className="bg-purple-800/40 rounded-lg p-4">
                      <h4 className="text-purple-300 font-medium mb-2">
                        📖 Texto ({languageLabels[currentLanguage]})
                      </h4>
                      <p className="text-purple-100 text-sm leading-relaxed whitespace-pre-line">
                        {selectedHino.textos[currentLanguage]}
                      </p>
                    </div>
                  </div>

                  <div className="bg-purple-800/40 rounded-lg p-4">
                    <h4 className="text-purple-300 font-medium mb-2">🙏 Invocação</h4>
                    <p className="text-purple-100 text-sm italic leading-relaxed">
                      {selectedHino.invocacao}
                    </p>
                  </div>
                </>
              ) : (
                <div className="text-center">
                  <h3 className="text-xl font-bold text-purple-100 mb-4">
                    🎵 Selecione um Hino
                  </h3>
                  <p className="text-purple-300 mb-4">
                    Clique em qualquer hino para ver:
                  </p>
                  <ul className="text-purple-400 text-sm space-y-2">
                    <li>📜 Correspondências rituais completas</li>
                    <li>📖 Texto em português, grego e pronúncia</li>
                    <li>🙏 Invocação personalizada</li>
                    <li>👑 Informações sobre a divindade</li>
                  </ul>
                  
                  <div className="mt-6 text-center">
                    <p className="text-purple-300 text-sm">
                      <strong>{filteredHinos.length}</strong> hinos disponíveis
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HinosFuncionais;

