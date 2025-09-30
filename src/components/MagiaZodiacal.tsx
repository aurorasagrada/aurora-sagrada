import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronDown } from 'lucide-react';

const MagiaZodiacal: React.FC = () => {
  const [magiaZodiacalData, setMagiaZodiacalData] = useState<any>(null);
  const [expandedSign, setExpandedSign] = useState<string | null>('aries');

  useEffect(() => {
    fetch('/magia-zodiacal-expandido.json')
      .then(response => response.json())
      .then(data => setMagiaZodiacalData(data));
  }, []);

  const toggleSign = (sign: string) => {
    setExpandedSign(expandedSign === sign ? null : sign);
  };

  if (!magiaZodiacalData) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-4">
            Magia Zodiacal Avançada
          </h1>
          <p className="text-purple-200 text-lg">Decanos, Faces e Correspondências Arcanas</p>
        </div>

        <div className="space-y-4">
          {magiaZodiacalData.signos && Object.entries(magiaZodiacalData.signos).map(([signKey, signData]: [string, any]) => (
            <div key={signKey} className="aurora-card overflow-hidden">
              <button
                onClick={() => toggleSign(signKey)}
                className="w-full p-6 text-left flex justify-between items-center"
              >
                <div className="flex items-center">
                  <span className="text-4xl mr-4">{signData.simbolo}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-purple-100">{signData.nome}</h2>
                    <p className="text-purple-300">{signData.elemento} • {signData.modalidade} • Regido por {signData.regente}</p>
                  </div>
                </div>
                <motion.div animate={{ rotate: expandedSign === signKey ? 180 : 0 }}>
                  <ChevronDown className="w-6 h-6 text-purple-300" />
                </motion.div>
              </button>

              <AnimatePresence>
                {expandedSign === signKey && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="px-6 pb-6"
                  >
                    <div className="border-t border-purple-700/50 pt-6">
                      <h3 className="aurora-title text-xl mb-4">Decanos de {signData.nome}</h3>
                      <div className="space-y-6">
                        {signData.decanos.map((decano: any) => (
                          <div key={decano.numero} className="aurora-inner-card p-4">
                            <h4 className="font-bold text-yellow-300 text-lg mb-2">{decano.numero}º Decano ({decano.graus}): {decano.nome_tradicional}</h4>
                            <p className="text-sm text-purple-300 italic mb-3">Regente: {decano.regente}</p>
                            <p className="text-sm text-purple-200 mb-4"><strong>Poder:</strong> {decano.poder_principal}</p>
                            <p className="text-sm text-purple-200 mb-4">{decano.descricao_completa}</p>
                            <div className="text-xs text-purple-400 space-y-2">
                              <p><strong>Usos Mágicos:</strong> {decano.usos_magicos.slice(0, 3).join(', ')}...</p>
                              <p><strong>Pedras:</strong> {decano.correspondencias.pedras.join(', ')}</p>
                              <p><strong>Ervas:</strong> {decano.correspondencias.ervas.join(', ')}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MagiaZodiacal;
