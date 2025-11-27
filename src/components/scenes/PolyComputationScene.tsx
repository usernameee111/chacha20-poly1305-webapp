import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Plus, Scissors, ShieldCheck, ArrowDown } from 'lucide-react';

const PolyComputationScene: React.FC = () => {
  // مراحل العملية:
  // 0: Start
  // Loop: 1: Add Block -> 2: Multiply by r -> 3: Modulo (Trim)
  // 4: Final Add s
  // 5: Show Tag
  const [stage, setStage] = useState(0);
  const [blockIndex, setBlockIndex] = useState(0);
  const [accValue, setAccValue] = useState(0); // قيمة وهمية للتمثيل البصري

  // عدد البلوكات (للمحاكاة)
  const TOTAL_BLOCKS = 3;

  const handleNext = () => {
    if (stage === 0) {
      setStage(1); // Start first block add
    } else if (stage === 1) {
      setAccValue(prev => prev + 10); // Visualize Addition
      setStage(2); // Go to Multiply
    } else if (stage === 2) {
      setAccValue(prev => prev * 2); // Visualize Growth
      setStage(3); // Go to Modulo
    } else if (stage === 3) {
      setAccValue(prev => prev / 1.5); // Visualize Trimming
      if (blockIndex < TOTAL_BLOCKS - 1) {
        setBlockIndex(prev => prev + 1);
        setStage(1); // Loop back to Add
      } else {
        setStage(4); // Go to Final Add s
      }
    } else if (stage === 4) {
      setStage(5); // Show Tag
    } else {
      // Reset
      setStage(0);
      setBlockIndex(0);
      setAccValue(0);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl relative min-h-[600px] overflow-hidden">
      
      <h2 className="text-3xl text-[#00ffff] font-bold mb-4">The Poly1305 Machine</h2>
      
      {/* شريط البلوكات القادمة (Conveyor Belt) */}
      <div className="w-full flex justify-center gap-2 mb-8 h-16">
         {Array.from({ length: TOTAL_BLOCKS }).map((_, i) => (
             <motion.div
                key={i}
                className={`w-16 h-12 rounded border flex items-center justify-center font-bold text-xs transition-all duration-500
                    ${i < blockIndex ? 'opacity-0 scale-0' : ''} 
                    ${i === blockIndex ? 'bg-[#00ffff] text-black border-[#00ffff] scale-110 shadow-lg' : 'bg-gray-700 text-gray-400 border-gray-600'}
                `}
                animate={i === blockIndex && stage === 1 ? { y: 100, opacity: 0 } : {}} // Drop into machine
             >
                 Block {i+1}
             </motion.div>
         ))}
      </div>

      {/* الآلة المركزية (The Machine Container) */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 bg-gray-800 rounded-3xl border-4 border-gray-600 flex flex-col items-center justify-center shadow-2xl overflow-hidden">
          
          {/* الخلفية الميكانيكية */}
          <div className="absolute inset-0 opacity-10 pointer-events-none grid grid-cols-6 gap-2">
             {Array.from({length: 36}).map((_,i) => <div key={i} className="w-full h-full bg-white/20 rounded-full"></div>)}
          </div>

          {/* 1. Accumulator (الوعاء) */}
          <motion.div 
             className="z-10 bg-black/50 w-48 h-32 rounded-xl border-2 border-[#9945ff] flex items-center justify-center relative"
             animate={{ 
                 scale: stage === 2 ? 1.1 : stage === 3 ? 0.9 : 1,
                 borderColor: stage === 3 ? '#ff0000' : '#9945ff'
             }}
          >
              <span className="text-3xl font-mono text-white font-bold">
                  {stage === 0 ? "EMPTY" : stage === 5 ? "DONE" : "ACCUMULATOR"}
              </span>
              
              {/* المؤشر البصري للامتلاء */}
              <motion.div 
                className="absolute bottom-0 left-0 w-full bg-[#9945ff]/30"
                animate={{ height: `${Math.min(100, accValue * 5)}%` }} 
              />
          </motion.div>

          {/* 2. Multiply Gear (r) */}
          <AnimatePresence>
            {stage === 2 && (
                <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    exit={{ scale: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute top-2 right-2 text-yellow-400 z-20"
                >
                    <Settings size={64} />
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-black text-xl">r</span>
                </motion.div>
            )}
          </AnimatePresence>

          {/* 3. Modulo Laser/Scissors */}
          <AnimatePresence>
            {stage === 3 && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 flex items-center justify-center bg-red-500/20"
                >
                    <div className="absolute top-0 w-full h-1 bg-red-500 shadow-[0_0_20px_red]" />
                    <span className="text-red-400 font-bold text-2xl bg-black px-2 rounded mt-[-100px]">MODULO CUT!</span>
                    <Scissors className="text-red-500 absolute right-4 top-10" size={40} />
                </motion.div>
            )}
          </AnimatePresence>

          {/* 4. Adding s */}
          <AnimatePresence>
            {stage === 4 && (
                <motion.div 
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-4 text-[#00ffff] font-bold text-xl flex flex-col items-center z-20"
                >
                    <Plus size={40} />
                    <span>Adding (s)</span>
                </motion.div>
            )}
          </AnimatePresence>

      </div>

      {/* 5. The Golden TAG */}
      <AnimatePresence>
          {stage === 5 && (
             <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1.5, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50"
             >
                 <div className="w-48 h-32 bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-700 rounded-xl border-4 border-yellow-100 shadow-[0_0_50px_rgba(234,179,8,0.6)] flex flex-col items-center justify-center">
                    <ShieldCheck size={48} className="text-white mb-2" />
                    <span className="text-white font-black text-2xl tracking-widest drop-shadow-md">TAG</span>
                    <span className="text-yellow-100 font-mono text-xs">16-byte Signature</span>
                 </div>
             </motion.div>
          )}
      </AnimatePresence>

      {/* Controls & Narrative */}
      <div className="mt-8 flex flex-col items-center gap-6 z-20 w-full px-4">
         <motion.div 
            key={stage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/60 backdrop-blur border border-gray-600 px-6 py-3 rounded-full text-center max-w-2xl h-20 flex items-center justify-center"
         >
             <p className="text-white dir-rtl text-lg">
                {stage === 0 && "جاهزين نشغل آلة Poly1305؟ الوعاء (Accumulator) فاضي."}
                {stage === 1 && `بنرمي البلوك رقم ${blockIndex + 1} جوه الآلة ونجمعه.`}
                {stage === 2 && "التروس بتلف! بنضرب الرقم كله في المفتاح (r)."}
                {stage === 3 && "الرقم كبر زيادة عن اللزوم! لازم نقص الزيادة (Modulo) عشان يفضل جوه الوعاء."}
                {stage === 4 && "خلصنا كل البلوكات.. آخر لمسة: بنضيف المفتاح (s)."}
                {stage === 5 && "مبروك! ده الـ TAG الذهبي. لو أي حد غير حرف في الرسالة، الختم ده مش هيفتح!"}
             </p>
         </motion.div>

         <button
            onClick={handleNext}
            className={`
                px-10 py-4 rounded-full font-bold text-lg shadow-lg transition-all active:scale-95 flex items-center gap-2
                ${stage === 5 
                    ? 'bg-yellow-500 text-black hover:bg-yellow-400 shadow-yellow-500/50' 
                    : 'bg-[#9945ff] text-white hover:bg-[#8031e6] shadow-[#9945ff]/50'}
            `}
         >
            {stage === 5 ? "Restart Process" : "Next Step"} 
            {stage !== 5 && <ArrowDown size={20} className={stage === 1 ? 'animate-bounce' : ''} />}
         </button>
      </div>

    </div>
  );
};

export default PolyComputationScene;