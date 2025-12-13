import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, XCircle, ArrowDown } from 'lucide-react';

const PolyVerificationScene: React.FC = () => {
  const [step, setStep] = useState(0);
  const [accValue, setAccValue] = useState(0);
  const TOTAL_BLOCKS = 3;

  const handleNext = () => {
    if (step < TOTAL_BLOCKS + 2) {
      if (step >= 1 && step <= TOTAL_BLOCKS) setAccValue(prev => prev + 10 * step); // Simulation
      setStep(prev => prev + 1);
    } else {
      setStep(0);
      setAccValue(0);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl min-h-[600px] overflow-hidden">
      <h2 className="text-3xl text-[#00ffff] font-bold mb-4">Poly1305 Verification</h2>

      <div className="relative w-64 h-64 bg-gray-800 rounded-3xl border-4 border-gray-600 flex items-center justify-center shadow-2xl mb-8">
        <motion.div 
          className="w-48 h-32 bg-black/50 rounded-xl border-2 border-[#9945ff] flex items-center justify-center relative"
          animate={{ scale: step >= 1 && step <= TOTAL_BLOCKS ? 1.1 : 1 }}
        >
          <span className="text-white font-bold text-2xl">
            {step === 0 ? "ACC EMPTY" 
            : step <= TOTAL_BLOCKS ? `Processing Block ${step}` 
            : step === TOTAL_BLOCKS + 1 ? "Add s" 
            : "Compare TAG"}
          </span>
        </motion.div>

        {/* TAG Result */}
        <AnimatePresence>
          {step === TOTAL_BLOCKS + 2 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1.5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
            >
              <ShieldCheck className="text-green-400" size={64} />
              <span className="text-white font-bold text-xl">Valid TAG</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-white text-center max-w-2xl mb-6 dir-rtl">
        {step === 0 && "جاهزين للتحقق؟ نبدأ من الوعاء الفارغ."}
        {step >= 1 && step <= TOTAL_BLOCKS && `نقوم بحساب كل بلوك ${step} ونحدث الوعاء.`}
        {step === TOTAL_BLOCKS + 1 && "نضيف s النهائي."}
        {step === TOTAL_BLOCKS + 2 && "نقارن الناتج مع TAG المرفق. لو نفس القيمة، الرسالة سليمة!"}
      </p>

      <button
        onClick={handleNext}
        className="px-10 py-4 rounded-full bg-[#00ffff] text-black font-bold shadow-lg flex items-center gap-2 hover:bg-[#00e0e0] active:scale-95"
      >
        {step === TOTAL_BLOCKS + 2 ? "Restart Verification" : "Next Step"} <ArrowDown size={20} />
      </button>
    </div>
  );
};

export default PolyVerificationScene;
