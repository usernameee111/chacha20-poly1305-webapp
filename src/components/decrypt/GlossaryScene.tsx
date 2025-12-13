
import React from 'react';
import { motion } from 'framer-motion';

// 🟦 بيانات البطاقات الخاصة بفك التشفير
const decryptCards = [
  // الصف الأول
  { 
    id: 'key', 
    title: 'Key', 
    sub: 'Same 32-byte key', 
    color: 'bg-red-500', 
    textColor: 'text-white',
    delay: 0.5 
  },
  { 
    id: 'nonce', 
    title: 'Nonce', 
    sub: 'Same 12-byte nonce', 
    color: 'bg-yellow-400', 
    textColor: 'text-black',
    delay: 0.8 
  },
  { 
    id: 'cipher', 
    title: 'Ciphertext', 
    sub: 'Encrypted message', 
    color: 'bg-green-500', 
    textColor: 'text-white',
    delay: 1.1 
  },

  // الصف الثاني
  { 
    id: 'const', 
    title: 'Constants', 
    sub: 'expand 32-byte k', 
    color: 'bg-blue-400', 
    textColor: 'text-white',
    delay: 1.4 
  },
  { 
    id: 'counter', 
    title: 'Counter', 
    sub: 'Start: 1 (same)', 
    color: 'bg-purple-400', 
    textColor: 'text-white',
    delay: 1.7 
  },
  { 
    id: 'aad', 
    title: 'AAD', 
    sub: 'Authenticates data', 
    color: 'bg-gray-400', 
    textColor: 'text-white',
    delay: 2.0 
  },
];

const DecryptionGlossaryScene: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] bg-[#1a1a2e] p-8 rounded-xl overflow-hidden relative">
      
      {/* شبكة البطاقات */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full z-10">
        {decryptCards.map((card) => (
          <motion.div
            key={card.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20, 
              delay: card.delay 
            }}
            whileHover={{ scale: 1.05 }}
            className={`${card.color} ${card.textColor} h-32 rounded-2xl flex flex-col items-center justify-center shadow-lg border-2 border-white/20 cursor-pointer`}
          >
            <h3 className="text-2xl font-bold mb-1">{card.title}</h3>
            <p className="text-sm font-mono opacity-90">{card.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Caption */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute bottom-8 bg-black/50 px-6 py-3 rounded-full backdrop-blur-sm border border-white/10"
      >
        <p className="text-white text-lg font-medium text-center dir-rtl">
          هنا بنستخدم نفس البيانات عشان نرجّع الرسالة لحالتها الأصلية!
        </p>
      </motion.div>

      {/* خلفية */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
    </div>
  );
};

export default DecryptionGlossaryScene;
