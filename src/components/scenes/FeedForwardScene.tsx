import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';

const FeedForwardScene: React.FC = () => {
  const [stage, setStage] = useState(0); // 0: Show Both, 1: Merge, 2: Result

  // بيانات وهمية للتبسيط (أرقام صغيرة عشان الجمع يكون واضح للأطفال)
  const originalState = Array.from({ length: 16 }, (_, i) => ({ val: i + 1, id: i }));
  const transformedState = Array.from({ length: 16 }, (_, i) => ({ val: (i + 1) * 2, id: i }));

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl relative min-h-[600px] overflow-hidden">
      
      {/* العنوان */}
      <h2 className="text-3xl text-[#00ffff] font-bold mb-8">The Final Mix (Feed-Forward)</h2>

      <div className="relative flex items-center justify-center w-full h-[400px]">
        
        {/* المصفوفة الأصلية (Original) */}
        <AnimatePresence>
          {stage < 2 && (
            <motion.div
              initial={{ x: -150, opacity: 0 }}
              animate={{ 
                x: stage === 1 ? 0 : -220, // تتحرك للوسط في المرحلة 1
                opacity: stage === 1 ? 0.5 : 1, // تصبح شفافة قليلاً عند الدمج
                scale: stage === 1 ? 0.95 : 1
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, type: 'spring' }}
              className="absolute bg-blue-900/30 p-4 rounded-xl border-2 border-blue-500/50"
            >
              <h3 className="text-blue-300 text-center mb-2 font-mono">Original State</h3>
              <div className="grid grid-cols-4 gap-2">
                {originalState.map((cell) => (
                  <div key={cell.id} className="w-12 h-12 flex items-center justify-center bg-blue-500/20 rounded text-blue-200 font-mono text-sm border border-blue-500/30">
                    {cell.val}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* علامة الجمع */}
        <AnimatePresence>
          {stage === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute z-10 bg-black/50 p-2 rounded-full"
            >
              <Plus size={48} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* المصفوفة المحولة (Transformed) */}
        <AnimatePresence>
          {stage < 2 && (
            <motion.div
              initial={{ x: 150, opacity: 0 }}
              animate={{ 
                x: stage === 1 ? 0 : 220, // تتحرك للوسط وتنطبق على الأولى
                opacity: 1
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, type: 'spring' }}
              className="absolute bg-rose-900/30 p-4 rounded-xl border-2 border-rose-500/50"
            >
              <h3 className="text-rose-300 text-center mb-2 font-mono">Transformed</h3>
              <div className="grid grid-cols-4 gap-2">
                {transformedState.map((cell) => (
                  <div key={cell.id} className="w-12 h-12 flex items-center justify-center bg-rose-500/20 rounded text-rose-200 font-mono text-sm border border-rose-500/30">
                    {cell.val}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* المصفوفة النهائية (Final Result) */}
        {stage === 2 && (
           <motion.div
             initial={{ scale: 0.5, opacity: 0 }}
             animate={{ scale: 1.1, opacity: 1 }}
             transition={{ type: 'spring', stiffness: 200 }}
             className="absolute bg-[#00ffff]/10 p-6 rounded-2xl border-4 border-[#00ffff] shadow-[0_0_50px_rgba(0,255,255,0.3)]"
           >
             <h3 className="text-[#00ffff] text-center mb-4 font-bold text-xl">FINAL KEYSTREAM STATE</h3>
             <div className="grid grid-cols-4 gap-3">
               {originalState.map((cell, i) => (
                 <motion.div 
                    key={i}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="w-16 h-16 flex flex-col items-center justify-center bg-[#00ffff]/20 rounded-lg text-white font-mono font-bold text-lg border border-[#00ffff]/50"
                 >
                   <span className="text-[10px] text-gray-400 mb-1">{cell.val} + {(i+1)*2}</span>
                   {cell.val + ((i+1)*2)}
                 </motion.div>
               ))}
             </div>
           </motion.div>
        )}

      </div>

      {/* التحكم والتعليق */}
      <div className="mt-8 flex flex-col items-center gap-6 z-20">
         <motion.div 
            className="bg-black/60 backdrop-blur border border-gray-600 px-6 py-3 rounded-full text-center"
         >
             <p className="text-white text-lg dir-rtl">
                {stage === 0 && "عندنا نسختين: النسخة الأصلية (من البداية) والنسخة اللي اتخلطت 20 مرة."}
                {stage === 1 && "بنضيفهم على بعض! (Original + Transformed)."}
                {stage === 2 && "دي النتيجة النهائية! مستحيل حد يعرف يرجع منها للأصل."}
             </p>
         </motion.div>

         <button
            onClick={() => setStage(prev => (prev + 1) % 3)}
            className="flex items-center gap-2 bg-[#9945ff] text-white px-8 py-3 rounded-full font-bold hover:bg-[#8031e6] transition-transform active:scale-95 shadow-lg"
         >
            {stage === 2 ? 'Replay' : 'Next Step'} <ArrowRight size={20} />
         </button>
      </div>

    </div>
  );
};

export default FeedForwardScene;