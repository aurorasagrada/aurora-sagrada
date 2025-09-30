import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

// Dados de exemplo (substituir por dados dinâmicos)
const rituaisSugeridos = [
  {
    titulo: 'Ritual de Prosperidade com Júpiter',
    descricao: 'Aproveite a energia expansiva de Júpiter para atrair abundância. Acenda um incenso de cedro e medite sobre seus objetivos financeiros, visualizando-os já realizados.',
    condicao: 'Júpiter em aspecto harmonioso com o Sol ou Vênus',
  },
  {
    titulo: 'Banho de Limpeza com a Lua Minguante',
    descricao: 'Prepare um banho com sal grosso e arruda para se livrar de energias negativas. Peça à Lua que leve embora tudo o que não lhe serve mais.',
    condicao: 'Lua na fase Minguante',
  },
  {
    titulo: 'Ritual de Amor com Vênus',
    descricao: 'Em uma sexta-feira, acenda uma vela rosa e um incenso de rosas. Peça a Vênus que traga mais amor e harmonia para sua vida.',
    condicao: 'Vênus em Touro ou Libra, ou em aspecto harmonioso com a Lua',
  },
];

const RituaisSugeridos = () => {
  return (
    <motion.div
      className="aurora-card p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
    >
      <h3 className="aurora-title text-xl mb-6 flex items-center">
        <Sparkles className="w-5 h-5 mr-3 text-yellow-400" />
        Rituais Sugeridos para Hoje
      </h3>

      <div className="space-y-4">
        {rituaisSugeridos.map((ritual, index) => (
          <div key={index} className="aurora-inner-card p-4">
            <h4 className="font-bold text-purple-200 mb-2">{ritual.titulo}</h4>
            <p className="text-sm text-purple-300 mb-2">{ritual.descricao}</p>
            <p className="text-xs text-purple-400 italic"><strong>Condição Ideal:</strong> {ritual.condicao}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default RituaisSugeridos;
