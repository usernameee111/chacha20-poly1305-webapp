import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Layers, Hash } from 'lucide-react';

const KeystreamDecryptScene: React.FC = () => {
  const [blockCounter, setBlockCounter] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [viewState, setViewState] = useState<'stream' | 'matrix'>('stream'); // نبدأ بالشريط النهائي

  const colors = [
    'bg-blue-500', 'bg-blue-500', 'bg-blue-500', 'bg-blue-500',
    'bg-rose-500', 'bg-rose-500', 'bg-rose-500', 'bg-rose-500',
    'bg-rose-500', 'bg-rose-500', 'bg-rose-500', 'bg-rose-500',
    'bg-emerald-500', 'bg-yellow-500', 'bg-yellow-500', 'bg-yellow-500'
  ];

  const decryptBlock = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    // 1. Show Stream first
    setViewState('stream');

    // 2. Transform to Matrix after delay (fading in original positions)
    setTimeout(() => {
      setViewState('matrix');
    }, 1500);

    // 3. Prepare next block
    setTimeout(() => {
      setBlockCounter(prev => prev + 1);
      setIsAnimating(false);
    }, 4000);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl min-h-[600px] overflow-hidden">
      
      {/* عداد البلوكات */}
      <div className="absolute top-6 right-6 flex flex-col items-end">
        <span className="text-gray-400 text-xs uppercase tracking-widest">Current Block</span>
        <motion.div 
          key={blockCounter}
          initial={{ scale: 1.5, color: '#fff' }}
          animate={{ scale: 1, color: '#00ffff' }}
          className="flex items-center gap-2 text-4xl font-mono font-bold"
        >
          <Hash size={24} /> {blockCounter}
        </motion.div>
        <p className="text-xs text-emerald-400 mt-1">Block Decrypted!</p>
      </div>

      <h2 className="text-3xl text-[#00ffff] font-bold mb-12">Keystream Decryption</h2>

      <div className="flex-grow flex flex-col items-center justify-center w-full relative">

        <motion.div 
          layout
          className={`
            transition-all duration-1000 ease-in-out
            ${viewState === 'matrix' 
              ? 'grid grid-cols-4 gap-4 w-80'
              : 'flex flex-row gap-1 w-full px-4 overflow-hidden'
            }
          `}
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <motion.div
              layoutId={`cell-${i}`}
              key={i}
              className={`
                ${colors[i]} relative rounded flex items-center justify-center font-mono text-white font-bold shadow-lg
                ${viewState === 'matrix' ? 'h-20 text-lg border-2 border-white/20' : 'h-16 flex-1 text-xs border border-white/10'}
              `}
              initial={false}
              animate={{
                opacity: 1,
                x: viewState === 'matrix' ? 0 : 0
              }}
            >
              {viewState === 'stream' ? (i + blockCounter * 10) : i + 1}

              {viewState === 'matrix' && i === 0 && (
                <span className="absolute -top-6 left-0 text-[10px] text-gray-400 whitespace-nowrap">Byte 0</span>
              )}
              {viewState === 'matrix' && i === 15 && (
                <span className="absolute -top-6 right-0 text-[10px] text-gray-400 whitespace-nowrap">Byte 15</span>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* سهم يوضح اتجاه التحويل */}
        <AnimatePresence>
          {viewState === 'matrix' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-20 text-[#00ffff] font-mono flex flex-col items-center"
            >
              <ArrowUp className="mb-2 animate-bounce" />
              <span>Decrypted to Matrix</span>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* التحكم والتعليق */}
      <div className="mt-8 flex flex-col items-center gap-6 z-20 w-full px-8">
        <motion.div 
          className="bg-black/60 backdrop-blur border border-gray-600 px-6 py-3 rounded-full text-center max-w-2xl"
        >
          <p className="text-white dir-rtl">
            {viewState === 'stream'
              ? `البلوك رقم ${blockCounter}: شريط البايت النهائي (Final Stream).`
              : "تم تحويله للمصفوفة الأصلية (Matrix) بعد فك التشفير!"}
          </p>
        </motion.div>

        <button
          onClick={decryptBlock}
          disabled={isAnimating}
          className={`
            flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all
            ${isAnimating ? 'bg-gray-700 cursor-wait' : 'bg-[#00ffff] text-black hover:scale-105 shadow-[0_0_20px_rgba(0,255,255,0.4)]'}
          `}
        >
          {isAnimating ? 'Decrypting...' : 'Decrypt Next Block'} <Layers size={20} />
        </button>
      </div>

    </div>
  );
};

export default KeystreamDecryptScene;
