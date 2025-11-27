import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Layers, Hash } from 'lucide-react';

const KeystreamScene: React.FC = () => {
  const [blockCounter, setBlockCounter] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [viewState, setViewState] = useState<'matrix' | 'stream'>('matrix'); // هل نعرضها كمصفوفة ولا شريط؟

  // محاكاة دورة حياة البلوك
  const generateBlock = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    // 1. Show Matrix
    setViewState('matrix');
    
    // 2. Transform to Stream after delay
    setTimeout(() => {
        setViewState('stream');
    }, 1500);

    // 3. Reset for next block
    setTimeout(() => {
        setBlockCounter(prev => prev + 1);
        setViewState('matrix'); // Return to start position
        setIsAnimating(false);
    }, 4000);
  };

  // الألوان لتوضيح تحول الأماكن
  const colors = [
    'bg-blue-500', 'bg-blue-500', 'bg-blue-500', 'bg-blue-500', // Constants
    'bg-rose-500', 'bg-rose-500', 'bg-rose-500', 'bg-rose-500', // Key
    'bg-rose-500', 'bg-rose-500', 'bg-rose-500', 'bg-rose-500', // Key
    'bg-emerald-500', 'bg-yellow-500', 'bg-yellow-500', 'bg-yellow-500' // Counter/Nonce
  ];

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl relative min-h-[600px] overflow-hidden">
      
      {/* منطقة العداد (Counter) */}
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
        <p className="text-xs text-emerald-400 mt-1">Counter increased!</p>
      </div>

      <h2 className="text-3xl text-[#00ffff] font-bold mb-12">Keystream Generation</h2>

      {/* منطقة التحول الرئيسية */}
      <div className="flex-grow flex flex-col items-center justify-center w-full relative">
        
        {/* الحاوية: تتغير من Grid لـ Flex حسب الحالة */}
        <motion.div 
            layout
            className={`
                transition-all duration-1000 ease-in-out
                ${viewState === 'matrix' 
                    ? 'grid grid-cols-4 gap-4 w-80' // شكل المصفوفة
                    : 'flex flex-row gap-1 w-full px-4 overflow-hidden' // شكل الشريط
                }
            `}
        >
            {Array.from({ length: 16 }).map((_, i) => (
                <motion.div
                    layoutId={`cell-${i}`} // الرابط السحري للحركة
                    key={i}
                    className={`
                        ${colors[i]} relative rounded flex items-center justify-center font-mono text-white font-bold shadow-lg
                        ${viewState === 'matrix' ? 'h-20 text-lg border-2 border-white/20' : 'h-16 flex-1 text-xs border border-white/10'}
                    `}
                    initial={false}
                    animate={{
                        opacity: 1,
                        x: viewState === 'stream' && !isAnimating ? 1000 : 0 // حركة خروج الشريط (اختياري)
                    }}
                >
                    {viewState === 'matrix' ? (i + blockCounter * 10) : ''} {/* أرقام وهمية تتغير مع البلوك */}
                    
                    {/* Label inside stream */}
                    {viewState === 'stream' && i === 0 && (
                        <span className="absolute -top-6 left-0 text-[10px] text-gray-400 whitespace-nowrap">Byte 0</span>
                    )}
                     {viewState === 'stream' && i === 15 && (
                        <span className="absolute -top-6 right-0 text-[10px] text-gray-400 whitespace-nowrap">Byte 63</span>
                    )}
                </motion.div>
            ))}
        </motion.div>

        {/* سهم وتسمية الشريط */}
        <AnimatePresence>
            {viewState === 'stream' && (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-20 text-[#00ffff] font-mono flex flex-col items-center"
                >
                    <ArrowDown className="mb-2 animate-bounce" />
                    <span>Keystream Block {blockCounter} (64 Bytes)</span>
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
                {viewState === 'matrix' 
                    ? `البلوك رقم ${blockCounter}: المصفوفة جاهزة ومطبخوة (Final State).` 
                    : "حولناها لشريط طويل (64 بايت) عشان نستخدمها كنغمة سرية!"}
             </p>
         </motion.div>

         <button
            onClick={generateBlock}
            disabled={isAnimating}
            className={`
                flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all
                ${isAnimating ? 'bg-gray-700 cursor-wait' : 'bg-[#00ffff] text-black hover:scale-105 shadow-[0_0_20px_rgba(0,255,255,0.4)]'}
            `}
         >
            {isAnimating ? 'Processing...' : 'Generate Next Block'} <Layers size={20} />
         </button>
      </div>

    </div>
  );
};

export default KeystreamScene;