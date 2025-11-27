import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, Shield, ArrowDown, Scissors } from 'lucide-react';

const PolyKeyScene: React.FC = () => {
  const [step, setStep] = useState(0); 
  // 0: Intro (Counter=0)
  // 1: Generate Block
  // 2: Extract 32 Bytes
  // 3: Split into r and s

  const handleNext = () => setStep(prev => Math.min(prev + 1, 3));
  const handleReset = () => setStep(0);

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl relative min-h-[600px] overflow-hidden">
      
      <h2 className="text-3xl text-[#00ffff] font-bold mb-8">Poly1305 Key Generation</h2>

      <div className="flex flex-col items-center justify-center flex-grow w-full gap-8 relative">
        
        {/* Step 1: Input Setup (Counter = 0) */}
        <div className="flex items-center gap-4 bg-black/40 p-4 rounded-xl border border-white/10">
            <div className="flex flex-col items-center">
                <span className="text-gray-400 text-xs mb-1">Function</span>
                <span className="font-mono text-[#00ffff] font-bold">ChaCha20_Block</span>
            </div>
            <div className="h-8 w-px bg-white/20"></div>
            <div className="flex flex-col items-center">
                <span className="text-gray-400 text-xs mb-1">Counter</span>
                <motion.div 
                    initial={{ scale: 1 }}
                    animate={{ scale: step === 0 ? [1, 1.2, 1] : 1, color: step === 0 ? '#ffff00' : '#fff' }}
                    className="font-mono font-bold text-xl"
                >
                    0
                </motion.div>
            </div>
        </div>

        {/* Arrow Down */}
        <motion.div animate={{ opacity: step >= 1 ? 1 : 0.3 }}>
            <ArrowDown className="text-white" />
        </motion.div>

        {/* Step 2: The Generated Block (64 Bytes) */}
        <div className="relative w-full max-w-2xl h-24 flex items-center justify-center">
            <AnimatePresence>
                {step >= 1 && (
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: '100%', opacity: 1 }}
                        className="h-16 bg-gradient-to-r from-blue-600 to-gray-700 rounded-lg flex items-center overflow-hidden border border-white/20 relative"
                    >
                        {/* الجزء الأول (المهم) */}
                        <div className={`h-full flex items-center justify-center transition-all duration-500 ${step >= 2 ? 'w-full bg-blue-600' : 'w-1/2 bg-blue-600'}`}>
                            <span className="text-white font-mono font-bold whitespace-nowrap px-4">
                                {step >= 2 ? "Poly1305 Key (32 Bytes)" : "First 32 Bytes"}
                            </span>
                        </div>
                        
                        {/* الجزء الثاني (المهمل) */}
                        {step < 2 && (
                            <div className="w-1/2 h-full bg-gray-700/50 flex items-center justify-center opacity-50">
                                <span className="text-gray-400 text-xs">Unused (Discarded)</span>
                            </div>
                        )}

                        {/* تأثير القص */}
                        {step === 2 && (
                             <motion.div 
                                initial={{ left: '50%', opacity: 0 }}
                                animate={{ opacity: [0, 1, 0], scale: [1, 1.5, 0] }}
                                transition={{ duration: 1 }}
                                className="absolute top-1/2 -translate-y-1/2 text-yellow-400 z-20"
                             >
                                 <Scissors size={40} />
                             </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* Step 3: Split into r and s */}
        <AnimatePresence>
            {step === 3 && (
                <div className="flex gap-8 mt-4 w-full max-w-2xl">
                    {/* Part R */}
                    <motion.div 
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex-1 bg-[#9945ff]/20 border border-[#9945ff] p-6 rounded-xl flex flex-col items-center gap-2"
                    >
                        <Shield className="text-[#9945ff]" size={32} />
                        <h3 className="text-xl font-bold text-white">r (16 bytes)</h3>
                        <p className="text-gray-400 text-xs text-center">Authentication Key<br/>(Evaluation Point)</p>
                    </motion.div>

                    {/* Part S */}
                    <motion.div 
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex-1 bg-[#00ffff]/20 border border-[#00ffff] p-6 rounded-xl flex flex-col items-center gap-2"
                    >
                        <Key className="text-[#00ffff]" size={32} />
                        <h3 className="text-xl font-bold text-white">s (16 bytes)</h3>
                        <p className="text-gray-400 text-xs text-center">Encryption Pad<br/>(Added at end)</p>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>

      </div>

      {/* Narrative & Controls */}
      <div className="mt-8 flex flex-col items-center gap-6 z-20">
         <motion.div 
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/60 backdrop-blur border border-gray-600 px-6 py-3 rounded-full text-center max-w-2xl"
         >
             <p className="text-white dir-rtl text-lg">
                {step === 0 && "بنستخدم نفس خلطة ChaCha20 بس المرة دي بنخلي العداد = 0."}
                {step === 1 && "بيطلع لينا شريط طويل (64 بايت) زي المرة اللي فاتت بالظبط."}
                {step === 2 && "بناخد أول 32 بايت بس، وبنرمي الباقي مش محتاجينه."}
                {step === 3 && "بنقسم الـ 32 بايت دول لنصين: (r) و (s). ده المفتاح اللي هنبصم بيه الرسالة!"}
             </p>
         </motion.div>

         <div className="flex gap-4">
            {step === 3 ? (
                 <button onClick={handleReset} className="bg-gray-700 text-white px-8 py-3 rounded-lg hover:bg-gray-600">
                    Start Again
                 </button>
            ) : (
                <button
                    onClick={handleNext}
                    className="bg-[#00ffff] text-black font-bold px-8 py-3 rounded-lg hover:bg-[#00e0e0] shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-transform active:scale-95"
                >
                    {step === 0 ? "Generate Poly Key" : "Next Step"}
                </button>
            )}
         </div>
      </div>

    </div>
  );
};

export default PolyKeyScene;