import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BitDecryptionScene: React.FC = () => {
  const [activeBit, setActiveBit] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [step, setStep] = useState(0); // 0: Ciphertext, 1: Keystream, 2: XOR, 3: Plaintext

  const [ciphertext, setCiphertext] = useState<number[]>(Array(32).fill(1));
  const [keystream, setKeystream] = useState<number[]>(Array(32).fill(0));
  const [plaintext, setPlaintext] = useState<number[]>(Array(32).fill(0));

  // تشغيل الأنيميشن (highlight كل بت على حدة)
  useEffect(() => {
    let interval: any;
    if (isAnimating) {
      interval = setInterval(() => {
        setActiveBit((prev) => {
          if (prev === null || prev >= 31) return 0;
          return prev + 1;
        });
      }, 150);
    } else {
      setActiveBit(null);
    }
    return () => clearInterval(interval);
  }, [isAnimating]);

  // حساب XOR أثناء الخطوة 2
  useEffect(() => {
    if (step === 2) {
      const result = ciphertext.map((bit, i) => bit ^ keystream[i]);
      setPlaintext(result);
    }
  }, [step, ciphertext, keystream]);

  // تغيير Keystream عشوائياً لكل بايت (توضيح العملية)
  const generateKeystream = () => {
    setKeystream(Array(32).fill(0).map(() => Math.round(Math.random())));
  };

  const nextStep = () => {
    if (step === 1) generateKeystream();
    if (step < 3) setStep(step + 1);
  };

  const resetScene = () => {
    setStep(0);
    setIsAnimating(false);
    setActiveBit(null);
    setCiphertext(Array(32).fill(1));
    setKeystream(Array(32).fill(0));
    setPlaintext(Array(32).fill(0));
  };

  const renderBits = (bitsArray: number[]) => (
    bitsArray.map((bit, i) => {
      const isActive = activeBit === i;
      return (
        <motion.div
          key={i}
          animate={{
            backgroundColor: bit === 1 ? '#00ffff' : (isActive ? '#9945ff' : '#1f2937'),
            boxShadow: bit === 1 
              ? '0 0 10px #00ffff' 
              : (isActive ? '0 0 15px #9945ff' : 'none')
          }}
          className="w-8 h-8 rounded-sm flex items-center justify-center text-[10px] font-bold text-white transition-colors duration-200"
        >
          {bit}
        </motion.div>
      );
    })
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] w-full bg-[#1a1a2e] p-6 rounded-xl border border-white/10 relative overflow-hidden">
      
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-mono text-[#00ffff] mb-2">Bit-level Decryption</h3>
        <p className="text-gray-300 dir-rtl">
          نوضح خطوة خطوة عملية فك التشفير من النص المشفر للـ Plaintext
        </p>
      </div>

      {/* عرض البتات حسب الخطوة */}
      <div className="flex flex-col md:flex-row gap-4 p-6 bg-black/40 rounded-2xl border border-white/20 shadow-2xl">
        <div className="flex flex-col items-center">
          <span className="text-sm text-gray-400 font-mono mb-2">Ciphertext</span>
          <div className="grid grid-cols-8 gap-2">{renderBits(ciphertext)}</div>
        </div>
        {step >= 1 && (
          <div className="flex flex-col items-center">
            <span className="text-sm text-gray-400 font-mono mb-2">Keystream</span>
            <div className="grid grid-cols-8 gap-2">{renderBits(keystream)}</div>
          </div>
        )}
        {step >= 2 && (
          <div className="flex flex-col items-center">
            <span className="text-sm text-gray-400 font-mono mb-2">Plaintext</span>
            <div className="grid grid-cols-8 gap-2">{renderBits(plaintext)}</div>
          </div>
        )}
      </div>

      {/* أزرار التحكم */}
      <div className="mt-6 flex gap-4">
        {step < 3 ? (
          <button
            onClick={nextStep}
            className="px-6 py-2 rounded-full bg-[#00ffff] text-black font-bold hover:bg-[#00e0e0] shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-transform active:scale-95"
          >
            Next Step
          </button>
        ) : (
          <button
            onClick={resetScene}
            className="px-6 py-2 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-colors"
          >
            Restart
          </button>
        )}
        <button
          onClick={() => setIsAnimating(!isAnimating)}
          className={`px-6 py-2 rounded-full font-bold transition-all ${
            isAnimating 
              ? 'bg-red-500 hover:bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]' 
              : 'bg-[#00ffff] hover:bg-[#00e0e0] text-black shadow-[0_0_20px_rgba(0,255,255,0.4)]'
          }`}
        >
          {isAnimating ? 'Stop Scan' : 'Start Scan'}
        </button>
      </div>

      {/* تعليق صوتي */}
      <motion.div
        className="absolute bottom-4 bg-black/80 px-6 py-2 rounded-full border border-gray-700"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <p className="text-white text-sm dir-rtl">
          {step === 0 && "ده النص المشفر (Ciphertext) اللي استلمناه."}
          {step === 1 && "الكمبيوتر بيولد الـ Keystream بناءً على المفتاح والـ nonce."}
          {step === 2 && "بنطبق عملية XOR بين الـ Ciphertext والـ Keystream عشان نوصل للـ Plaintext."}
          {step === 3 && "تم فك التشفير! النص الأصلي ظاهر دلوقتي."}
        </p>
      </motion.div>

    </div>
  );
};

export default BitDecryptionScene;
