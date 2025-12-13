import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Ruler, Grid, ArrowLeft } from 'lucide-react';

const PolyDataDecryptScene: React.FC = () => {
  const [step, setStep] = useState(0);

  const BlockTile = ({ label, sub, color, width = "w-32", icon: Icon }: any) => (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`${width} h-24 rounded-lg ${color} border-2 border-white/20 flex flex-col items-center justify-center relative shadow-lg mx-1`}
    >
      {Icon && <Icon className="mb-1 opacity-80" size={20} />}
      <span className="font-bold text-white text-sm md:text-base">{label}</span>
      {sub && <span className="text-[10px] text-white/70 font-mono mt-1">{sub}</span>}
    </motion.div>
  );

  const PaddingTiles = () => (
    <motion.div 
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: 'auto', opacity: 1 }}
      className="flex gap-0.5 mx-1 relative"
    >
      {[1,2,3].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: i*0.1 }}
          className="w-4 h-24 bg-gray-600/50 border border-dashed border-gray-400/50 rounded-sm"
        />
      ))}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 whitespace-nowrap">
        Remove Padding
      </div>
    </motion.div>
  );

  return (
    <div className="flex flex-col items-center w-full max-w-6xl mx-auto py-8 bg-[#1a1a2e] rounded-xl relative min-h-[600px] overflow-hidden">
      
      <h2 className="text-3xl text-[#00ffff] font-bold mb-4">Poly1305 Data Extraction (Decrypt)</h2>
      <p className="text-gray-400 mb-12 text-center max-w-2xl dir-rtl">
        لتوضيح استرجاع البيانات الأصلية، نمشي بالعكس: من الأطوال → إزالة Padding → استخراج النص المشفر → AAD.
      </p>

      <div className="flex-grow flex items-center justify-center w-full overflow-x-auto px-4 pb-4">
        <div className="flex items-end min-w-max">

            {/* 1. Lengths */}
            <AnimatePresence>
                {step >= 0 && (
                    <div className="flex ml-2">
                        <BlockTile 
                            label="Len(AAD)" 
                            sub="8-bytes" 
                            color="bg-yellow-600" 
                            width="w-24"
                            icon={Ruler} 
                        />
                        <BlockTile 
                            label="Len(Cipher)" 
                            sub="8-bytes" 
                            color="bg-yellow-600" 
                            width="w-24"
                            icon={Ruler} 
                        />
                    </div>
                )}
            </AnimatePresence>

            {/* 2. Remove Padding 2 */}
            <AnimatePresence>
                {step >= 1 && <PaddingTiles />}
            </AnimatePresence>

            {/* 3. Ciphertext */}
            <AnimatePresence>
                {step >= 2 && (
                    <BlockTile 
                        label="Ciphertext" 
                        sub="Encrypted Msg" 
                        color="bg-purple-600" 
                        width="w-48"
                        icon={Grid} 
                    />
                )}
            </AnimatePresence>

            {/* 4. Remove Padding 1 */}
            <AnimatePresence>
                {step >= 3 && <PaddingTiles />}
            </AnimatePresence>

            {/* 5. AAD */}
            <AnimatePresence>
                {step >= 4 && (
                    <BlockTile 
                        label="AAD" 
                        sub="Header Data" 
                        color="bg-slate-600" 
                        icon={Package} 
                    />
                )}
            </AnimatePresence>

        </div>
      </div>

      {/* شرح الخطوة */}
      <div className="w-full bg-white/5 border-t border-white/10 p-6 mt-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
              
              <motion.div 
                 key={step}
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="flex-1 text-center md:text-left"
              >
                  <p className="text-white text-lg font-medium dir-rtl">
                    {step === 0 && "نبدأ بالاطلاع على الأطوال (Len(AAD), Len(Ciphertext))."}
                    {step === 1 && "نزيل Padding الأخير من النص المشفر."}
                    {step === 2 && "نستخرج النص المشفر الفعلي."}
                    {step === 3 && "نزيل Padding الخاص بالـ AAD."}
                    {step === 4 && "نستعيد الـ AAD الأصلي (Header Data). العملية انتهت!"}
                  </p>
              </motion.div>

              <button
                onClick={() => setStep(prev => Math.min(prev + 1, 4))}
                disabled={step === 4}
                className="flex items-center gap-2 bg-[#00ffff] text-black px-6 py-3 rounded-full font-bold hover:bg-[#00e0e0] disabled:opacity-50 disabled:bg-gray-600 shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all active:scale-95 whitespace-nowrap"
              >
                 {step === 4 ? "Data Restored" : "Next Step"} <ArrowLeft size={18} />
              </button>

          </div>
      </div>

    </div>
  );
};

export default PolyDataDecryptScene;
