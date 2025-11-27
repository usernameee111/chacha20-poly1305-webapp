import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ShieldAlert, Lock, Unlock, RefreshCw, AlertTriangle } from 'lucide-react';

const ReceiverVerificationScene: React.FC = () => {
  const [step, setStep] = useState(0); 
  // 0: Receive, 1: Calculate Tag, 2: Compare, 3: Result (Decrypt or Reject)
  const [isTampered, setIsTampered] = useState(false);

  const receivedTag = "E8...4A"; // Tag الأصلي
  const calculatedTag = isTampered ? "F2...9B" : "E8...4A"; // لو ملعوب فيها، الحساب هيطلع مختلف

  const handleNext = () => setStep(prev => prev + 1);
  const handleReset = () => { setStep(0); setIsTampered(false); };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl relative min-h-[600px] overflow-hidden">
      
      <h2 className="text-3xl text-[#00ffff] font-bold mb-8">Receiver Side: Verification & Decrypt</h2>

      {/* زرار "الهكر" - للتجربة التعليمية */}
      {step === 0 && (
          <button 
            onClick={() => setIsTampered(!isTampered)}
            className={`absolute top-4 right-4 px-4 py-2 rounded-lg text-xs font-bold border transition-all flex items-center gap-2
                ${isTampered ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-gray-700 border-gray-600 text-gray-400 hover:text-white'}
            `}
          >
            <AlertTriangle size={16} />
            {isTampered ? "Message Tampered!" : "Tamper Message (Try Hack)"}
          </button>
      )}

      <div className="flex-grow flex flex-col items-center justify-center w-full gap-8 relative z-10">
        
        {/* Step 1: Receiving the Package */}
        <div className="flex gap-4 items-center">
            {/* الرسالة المستلمة */}
            <motion.div 
                className={`p-6 rounded-xl border-2 flex flex-col items-center gap-2 bg-gray-800 transition-colors duration-500
                    ${isTampered ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)]' : 'border-gray-600'}
                `}
            >
                <Lock size={32} className="text-gray-400" />
                <span className="text-white font-bold">Ciphertext</span>
                {isTampered && <span className="text-[10px] text-red-400 bg-red-900/50 px-2 rounded">Modified!</span>}
            </motion.div>

            <span className="text-2xl text-gray-500">+</span>

            {/* الـ Tag المستلم */}
            <motion.div className="p-6 rounded-xl border-2 border-[#00ffff] bg-[#00ffff]/10 flex flex-col items-center gap-2">
                <ShieldCheck size={32} className="text-[#00ffff]" />
                <span className="text-[#00ffff] font-bold font-mono">{receivedTag}</span>
                <span className="text-[10px] text-gray-400">Received Tag</span>
            </motion.div>
        </div>

        {/* Step 2: Recalculate */}
        <AnimatePresence>
            {step >= 1 && (
                <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: 'auto', opacity: 1 }}
                    className="flex flex-col items-center gap-2"
                >
                    <div className="h-12 w-1 bg-dashed bg-gradient-to-b from-gray-500 to-transparent"></div>
                    <div className="bg-black/40 px-6 py-2 rounded-full border border-gray-600 text-sm text-gray-300 flex items-center gap-2">
                        <RefreshCw className="animate-spin" size={16} /> 
                        Computing Poly1305 on Received Ciphertext...
                    </div>
                    <div className="mt-2 p-4 bg-gray-700 rounded-lg border border-white/20 text-center">
                        <span className="block text-xs text-gray-400 mb-1">Calculated Tag (Locally)</span>
                        <span className={`font-mono font-bold text-xl ${isTampered ? 'text-red-400' : 'text-green-400'}`}>
                            {calculatedTag}
                        </span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>

        {/* Step 3: Compare & Result */}
        <AnimatePresence>
            {step >= 2 && (
                <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }}
                    className="mt-4 flex flex-col items-center"
                >
                    {receivedTag === calculatedTag ? (
                        // SUCCESS CASE
                        <div className="flex flex-col items-center">
                            <motion.div 
                                initial={{ scale: 0 }} animate={{ scale: 1.2 }} 
                                className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_30px_#22c55e]"
                            >
                                <ShieldCheck size={48} className="text-white" />
                            </motion.div>
                            <h3 className="text-green-400 text-2xl font-bold mt-4">MATCH! Message is Authentic</h3>
                            
                            {/* Decryption Animation */}
                            {step >= 3 && (
                                <motion.div 
                                    initial={{ y: 20, opacity: 0 }} 
                                    animate={{ y: 0, opacity: 1 }}
                                    className="mt-6 p-6 bg-[#00ffff]/10 border border-[#00ffff] rounded-xl flex items-center gap-4"
                                >
                                    <Unlock className="text-[#00ffff]" />
                                    <div>
                                        <div className="text-xs text-[#00ffff] mb-1">DECRYPTING...</div>
                                        <div className="text-white font-mono text-lg">PLAINTEXT: "HELLO"</div>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    ) : (
                        // FAILURE CASE
                        <div className="flex flex-col items-center">
                            <motion.div 
                                initial={{ scale: 0 }} animate={{ scale: 1.2 }} 
                                className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_30px_#dc2626] animate-pulse"
                            >
                                <ShieldAlert size={48} className="text-white" />
                            </motion.div>
                            <h3 className="text-red-500 text-2xl font-bold mt-4">MISMATCH! Verification Failed</h3>
                            <p className="text-gray-400 mt-2">Discarding Message. Do NOT Decrypt.</p>
                        </div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>

      </div>

      {/* Narrative & Controls */}
      <div className="mt-8 flex flex-col items-center gap-6 z-20 w-full px-4">
         <motion.div 
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/60 backdrop-blur border border-gray-600 px-6 py-3 rounded-full text-center max-w-2xl"
         >
             <p className="text-white dir-rtl text-lg">
                {step === 0 && isTampered && "تحذير: الرسالة دي حد لعب فيها وغير حرف واحد بس. تعالوا نشوف المستقبل هيكتشف ده إزاي."}
                {step === 0 && !isTampered && "المستقبل استلم الرسالة والـ Tag. أول خطوة: يولد المفتاح ويحسب الـ Tag بنفسه."}
                {step === 1 && "المستقبل بيحسب الـ Tag على النص المشفر اللي وصله..."}
                {step === 2 && !isTampered && "البطاقتين زي بعض بالظبط! (Match). ده معناه الرسالة سليمة."}
                {step === 2 && isTampered && "كارثة! البطاقة المحسوبة غير البطاقة اللي وصلت. (Mismatch)."}
                {step === 3 && "بما إن الـ Tag سليم، نقدر نشغل الـ XOR ونرجع الرسالة الأصلية بأمان."}
             </p>
         </motion.div>

         <div className="flex gap-4">
            {step === 3 || (step === 2 && isTampered) ? (
                 <button onClick={handleReset} className="bg-gray-700 text-white px-8 py-3 rounded-lg hover:bg-gray-600">
                    Try Again
                 </button>
            ) : (
                <button
                    onClick={handleNext}
                    className="bg-[#00ffff] text-black font-bold px-8 py-3 rounded-lg hover:bg-[#00e0e0] shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-transform active:scale-95"
                >
                    {step === 2 ? "Decrypt Message" : "Next Step"}
                </button>
            )}
         </div>
      </div>
    </div>
  );
};

export default ReceiverVerificationScene;