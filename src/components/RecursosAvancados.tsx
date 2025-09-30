import React, { useState } from 'react';

const RecursosAvancados: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('transitos');

  const transitosAtuais = [
    {
      aspecto: "Sol ⚹ Lua",
      orbe: "2°15'",
      duracao: "3 dias",
      intensidade: "Forte",
      interpretacao: "Este sextil entre Sol e Lua cria uma harmonia perfeita entre a consciência e o inconsciente, entre a vontade e as emoções. É um aspecto de integração psíquica que favorece o equilíbrio interior e a manifestação harmoniosa dos desejos. Durante este período, há uma sincronização natural entre os impulsos conscientes e as necessidades emocionais, criando condições ideais para tomadas de decisão equilibradas e ações que fluem naturalmente. Este aspecto é especialmente favorável para rituais de cura, trabalhos de manifestação e práticas que visam a integração de polaridades. A energia flui de forma suave e construtiva, permitindo que projetos iniciados neste período tenham bases sólidas e desenvolvimento harmonioso.",
      usosMagicos: [
        "Rituais de equilíbrio e harmonia",
        "Trabalhos de cura emocional",
        "Manifestação de desejos pessoais",
        "Práticas de integração psíquica",
        "Consagrações e bênçãos"
      ]
    },
    {
      aspecto: "Vênus □ Marte",
      orbe: "1°42'",
      duracao: "5 dias",
      intensidade: "Muito Forte",
      interpretacao: "A quadratura entre Vênus e Marte gera uma tensão criativa poderosa entre o princípio do amor e o da ação, entre a receptividade e a assertividade. Este aspecto desperta paixões intensas e pode manifestar-se como conflitos em relacionamentos ou como uma energia sexual e criativa muito potente. É um período de grande magnetismo pessoal, mas que requer cuidado para não se deixar levar por impulsos destrutivos. A tensão entre estes planetas pode ser canalizada de forma construtiva através de atividades artísticas, esportivas ou rituais que trabalhem com a polaridade masculino-feminino. Este é um momento propício para trabalhos mágicos que envolvam atração, sedução e transformação de energias sexuais em poder espiritual.",
      usosMagicos: [
        "Rituais de atração e magnetismo",
        "Trabalhos com energia sexual",
        "Magia de transformação pessoal",
        "Rituais de paixão e criatividade",
        "Práticas tântricas"
      ]
    },
    {
      aspecto: "Mercúrio ⚹ Júpiter",
      orbe: "0°58'",
      duracao: "2 dias",
      intensidade: "Excelente",
      interpretacao: "O sextil entre Mercúrio e Júpiter expande a mente e favorece o aprendizado, a comunicação inspirada e a compreensão de conceitos elevados. Este aspecto harmonioso combina a agilidade mental mercurial com a sabedoria jupiteriana, criando condições ideais para estudos esotéricos, ensino espiritual e comunicação de verdades superiores. É um período excelente para escrever, ensinar, viajar com propósitos educativos e estabelecer conexões intelectuais significativas. A mente está especialmente receptiva a insights e revelações, e a capacidade de síntese e compreensão está amplificada. Este aspecto favorece particularmente trabalhos divinatórios, estudos astrológicos e práticas que envolvam a transmissão de conhecimento sagrado.",
      usosMagicos: [
        "Rituais de sabedoria e conhecimento",
        "Trabalhos divinatórios",
        "Estudos esotéricos avançados",
        "Comunicação com guias espirituais",
        "Rituais de expansão mental"
      ]
    }
  ];

  const eclipsesProximos = [
    {
      tipo: "Eclipse Solar",
      data: "14 de outubro de 2025",
      signo: "Libra",
      grau: "21°07'",
      visibilidade: "Parcial no Brasil",
      duracao: "4h 28m",
      interpretacao: "Este eclipse solar em Libra marca um portal de transformação nas áreas de relacionamentos, justiça e equilíbrio. Eclipses solares representam novos começos e oportunidades de renascimento, especialmente nas áreas governadas pelo signo onde ocorrem. Em Libra, este eclipse traz foco para parcerias, contratos, questões legais e a busca por harmonia e beleza. É um momento poderoso para iniciar novos relacionamentos, renegociar acordos existentes e buscar maior equilíbrio em todas as áreas da vida. A energia do eclipse permanece ativa por aproximadamente 6 meses, criando um período de transformação gradual mas profunda.",
      rituais: [
        "Ritual de renovação de votos ou compromissos",
        "Cerimônia de equilíbrio dos chakras",
        "Trabalho de cura para relacionamentos",
        "Ritual de justiça e verdade",
        "Consagração de objetos de beleza e arte"
      ]
    },
    {
      tipo: "Eclipse Lunar",
      data: "28 de outubro de 2025",
      signo: "Touro",
      grau: "5°03'",
      visibilidade: "Total no Brasil",
      duracao: "1h 25m",
      interpretacao: "O eclipse lunar em Touro representa um momento de culminação e liberação nas áreas materiais e sensoriais da vida. Eclipses lunares são portais de liberação e transformação emocional, trazendo à tona questões que precisam ser resolvidas ou liberadas. Em Touro, este eclipse foca nas questões de segurança material, valores pessoais, sensualidade e conexão com a natureza. É um momento poderoso para liberar padrões limitantes relacionados ao dinheiro, autoestima e prazer. A energia intensa deste eclipse pode trazer revelações importantes sobre o que realmente valoriza e o que precisa ser transformado em sua relação com o mundo material.",
      rituais: [
        "Ritual de abundância e prosperidade",
        "Cerimônia de conexão com a Terra",
        "Trabalho de liberação de bloqueios financeiros",
        "Ritual de sensualidade e prazer sagrado",
        "Consagração de cristais e objetos de poder"
      ]
    }
  ];

  const luaForaDeCurso = [
    {
      inicio: "19 de setembro, 14:32",
      fim: "19 de setembro, 22:15",
      duracao: "7h 43m",
      ultimoAspecto: "Lua □ Saturno",
      proximoSigno: "Áries",
      interpretacao: "Durante este período de Lua Fora de Curso, a energia lunar está em transição, criando um momento de pausa e reflexão. A Lua fez seu último aspecto maior (quadratura com Saturno) e agora flutua livremente até entrar em Áries. Este é um período onde as emoções podem parecer desconectadas ou onde decisões importantes devem ser evitadas. É um momento ideal para atividades contemplativas, meditação, limpeza energética e preparação para o novo ciclo que se iniciará quando a Lua entrar em Áries. Use este tempo para processar experiências recentes e se preparar para a energia mais dinâmica que virá.",
      atividades: [
        "Meditação e contemplação",
        "Limpeza energética de ambientes",
        "Organização e arrumação",
        "Práticas de relaxamento",
        "Evitar decisões importantes"
      ]
    }
  ];

  const mansaoLunar = {
    numero: 28,
    nome: "Al-Fargh al-Mukhar",
    traducao: "A Primeira Torrente",
    estrela: "Markab (α Pegasi)",
    elemento: "Ar",
    qualidade: "Benéfica",
    regente: "Saturno",
    interpretacao: "A 28ª mansão lunar, Al-Fargh al-Mukhar, é conhecida como 'A Primeira Torrente' e está associada à estrela Markab na constelação de Pégaso. Esta mansão representa novos começos, purificação e o fluxo de energias renovadoras. É uma mansão de grande poder transformador, onde as águas celestiais lavam e purificam, preparando o terreno para novos ciclos. Regida por Saturno, esta mansão combina a sabedoria da experiência com a necessidade de renovação. É um período favorável para rituais de purificação, limpeza kármica e preparação para novos empreendimentos. A energia desta mansão é como uma chuva benéfica que fertiliza a terra para novos plantios.",
    correspondencias: {
      pedra: "Safira",
      metal: "Chumbo",
      planta: "Heliotrópico",
      incenso: "Mirra",
      cor: "Azul profundo",
      numero: 7,
      letra: "ظ (Zah)"
    },
    rituais: [
      "Rituais de purificação e limpeza",
      "Trabalhos de renovação espiritual",
      "Cerimônias de novos começos",
      "Práticas de liberação kármica",
      "Consagração de novos projetos"
    ]
  };

  const renderTransitos = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-purple-300 mb-4">🌟 Trânsitos Atuais</h3>
      {transitosAtuais.map((transito, index) => (
        <div key={index} className="bg-purple-800/30 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-xl font-bold text-yellow-300">{transito.aspecto}</h4>
            <div className="text-right text-sm">
              <div className="text-purple-300">Orbe: {transito.orbe}</div>
              <div className="text-purple-300">Duração: {transito.duracao}</div>
              <div className={`font-bold ${
                transito.intensidade === 'Excelente' ? 'text-green-400' :
                transito.intensidade === 'Muito Forte' ? 'text-orange-400' :
                transito.intensidade === 'Forte' ? 'text-yellow-400' : 'text-blue-400'
              }`}>
                {transito.intensidade}
              </div>
            </div>
          </div>
          <p className="text-purple-100 mb-4 leading-relaxed">{transito.interpretacao}</p>
          <div>
            <h5 className="text-lg font-semibold text-yellow-300 mb-2">🔮 Usos Mágicos:</h5>
            <ul className="list-disc list-inside text-purple-200 space-y-1">
              {transito.usosMagicos.map((uso, i) => (
                <li key={i}>{uso}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );

  const renderEclipses = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-purple-300 mb-4">🌑 Próximos Eclipses</h3>
      {eclipsesProximos.map((eclipse, index) => (
        <div key={index} className="bg-indigo-800/30 backdrop-blur-sm rounded-lg p-6 border border-indigo-500/30">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h4 className="text-xl font-bold text-yellow-300">{eclipse.tipo}</h4>
              <div className="text-purple-300">{eclipse.data}</div>
              <div className="text-purple-300">{eclipse.signo} {eclipse.grau}</div>
            </div>
            <div className="text-right text-sm">
              <div className="text-purple-300">Visibilidade: {eclipse.visibilidade}</div>
              <div className="text-purple-300">Duração: {eclipse.duracao}</div>
            </div>
          </div>
          <p className="text-purple-100 mb-4 leading-relaxed">{eclipse.interpretacao}</p>
          <div>
            <h5 className="text-lg font-semibold text-yellow-300 mb-2">🌟 Rituais Recomendados:</h5>
            <ul className="list-disc list-inside text-purple-200 space-y-1">
              {eclipse.rituais.map((ritual, i) => (
                <li key={i}>{ritual}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );

  const renderLuaForaDeCurso = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-purple-300 mb-4">🌙 Lua Fora de Curso</h3>
      {luaForaDeCurso.map((periodo, index) => (
        <div key={index} className="bg-blue-800/30 backdrop-blur-sm rounded-lg p-6 border border-blue-500/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <h4 className="text-lg font-bold text-yellow-300 mb-2">⏰ Período</h4>
              <div className="text-purple-200">Início: {periodo.inicio}</div>
              <div className="text-purple-200">Fim: {periodo.fim}</div>
              <div className="text-purple-200">Duração: {periodo.duracao}</div>
            </div>
            <div>
              <h4 className="text-lg font-bold text-yellow-300 mb-2">🌟 Detalhes</h4>
              <div className="text-purple-200">Último aspecto: {periodo.ultimoAspecto}</div>
              <div className="text-purple-200">Próximo signo: {periodo.proximoSigno}</div>
            </div>
          </div>
          <p className="text-purple-100 mb-4 leading-relaxed">{periodo.interpretacao}</p>
          <div>
            <h5 className="text-lg font-semibold text-yellow-300 mb-2">✨ Atividades Recomendadas:</h5>
            <ul className="list-disc list-inside text-purple-200 space-y-1">
              {periodo.atividades.map((atividade, i) => (
                <li key={i}>{atividade}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );

  const renderMansaoLunar = () => (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-purple-300 mb-4">🏰 Mansão Lunar Atual</h3>
      <div className="bg-purple-800/30 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h4 className="text-xl font-bold text-yellow-300 mb-4">
              {mansaoLunar.numero}ª Mansão: {mansaoLunar.nome}
            </h4>
            <div className="space-y-2 text-purple-200">
              <div><strong>Tradução:</strong> {mansaoLunar.traducao}</div>
              <div><strong>Estrela:</strong> {mansaoLunar.estrela}</div>
              <div><strong>Elemento:</strong> {mansaoLunar.elemento}</div>
              <div><strong>Qualidade:</strong> {mansaoLunar.qualidade}</div>
              <div><strong>Regente:</strong> {mansaoLunar.regente}</div>
            </div>
          </div>
          <div>
            <h5 className="text-lg font-semibold text-yellow-300 mb-3">🔮 Correspondências</h5>
            <div className="grid grid-cols-2 gap-2 text-sm text-purple-200">
              <div><strong>Pedra:</strong> {mansaoLunar.correspondencias.pedra}</div>
              <div><strong>Metal:</strong> {mansaoLunar.correspondencias.metal}</div>
              <div><strong>Planta:</strong> {mansaoLunar.correspondencias.planta}</div>
              <div><strong>Incenso:</strong> {mansaoLunar.correspondencias.incenso}</div>
              <div><strong>Cor:</strong> {mansaoLunar.correspondencias.cor}</div>
              <div><strong>Número:</strong> {mansaoLunar.correspondencias.numero}</div>
            </div>
          </div>
        </div>
        <p className="text-purple-100 mb-4 leading-relaxed">{mansaoLunar.interpretacao}</p>
        <div>
          <h5 className="text-lg font-semibold text-yellow-300 mb-2">🌟 Rituais da Mansão:</h5>
          <ul className="list-disc list-inside text-purple-200 space-y-1">
            {mansaoLunar.rituais.map((ritual, i) => (
              <li key={i}>{ritual}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            🔮 RECURSOS AVANÇADOS
          </h1>
          <p className="text-purple-300 text-lg">
            Análises astrológicas profundas e ferramentas especializadas
          </p>
        </div>

        {/* Menu de Navegação */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {[
            { id: 'transitos', label: '🌟 Trânsitos', desc: 'Aspectos atuais' },
            { id: 'eclipses', label: '🌑 Eclipses', desc: 'Próximos eventos' },
            { id: 'lua-fora', label: '🌙 Lua Fora de Curso', desc: 'Períodos especiais' },
            { id: 'mansao', label: '🏰 Mansão Lunar', desc: 'Estação atual' }
          ].map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeSection === section.id
                  ? 'bg-purple-600 text-white shadow-lg scale-105'
                  : 'bg-purple-800/50 text-purple-200 hover:bg-purple-700/50'
              }`}
            >
              <div className="text-center">
                <div className="text-lg">{section.label}</div>
                <div className="text-xs opacity-75">{section.desc}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Conteúdo das Seções */}
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
          {activeSection === 'transitos' && renderTransitos()}
          {activeSection === 'eclipses' && renderEclipses()}
          {activeSection === 'lua-fora' && renderLuaForaDeCurso()}
          {activeSection === 'mansao' && renderMansaoLunar()}
        </div>
      </div>
    </div>
  );
};

export default RecursosAvancados;

