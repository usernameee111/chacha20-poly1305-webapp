import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BitViewScene: React.FC = () => {
  const [activeBit, setActiveBit] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  
  // حالة تمثل قيمة البتات (0 أو 1) - مبدئياً كلها أصفار
  // بنعمل مصفوفة طولها 32 عنصر
  const [bits, setBits] = useState<number[]>(Array(32).fill(0));

  // تشغيل الأنيميشن (المسح التتابعي)
  useEffect(() => {
    let interval: any;
    if (isAnimating) {
      interval = setInterval(() => {
        setActiveBit((prev) => {
          if (prev === null || prev >= 31) return 0;
          return prev + 1;
        });
      }, 100); // سرعة التنقل بين البتات
    } else {
      setActiveBit(null);
    }
    return () => clearInterval(interval);
  }, [isAnimating]);

  // دالة تغيير قيمة البت عند الضغط عليه
  const toggleBit = (index: number) => {
    const newBits = [...bits];
    newBits[index] = newBits[index] === 0 ? 1 : 0;
    setBits(newBits);
    // نوقف الأنيميشن عشان اليوزر يركز
    setIsAnimating(false);
    setActiveBit(index);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] w-full bg-[#1a1a2e] p-6 rounded-xl border border-white/10 relative overflow-hidden">
      
      {/* العنوان والتوضيح */}
      <div className="mb-8 text-center z-10">
        <h3 className="text-2xl font-mono text-[#00ffff] mb-2">32-Bit Word Structure</h3>
        <p className="text-gray-300 dir-rtl">
          كل خانة في المصفوفة عبارة عن 4 بايت = 32 بت. 
          <br/>
          <span className="text-sm text-gray-500">(اضغط على أي بت لتغيير قيمته)</span>
        </p>
      </div>

      {/* حاوية الكلمة (The Word Container) */}
      <div className="flex flex-col md:flex-row gap-4 p-6 bg-black/40 rounded-2xl border border-white/20 shadow-2xl">
        
        {/* تقسيم الـ 32 بت إلى 4 مجموعات (Bytes) */}
        {[0, 1, 2, 3].map((byteIndex) => (
          <div key={byteIndex} className="flex flex-col gap-2">
            {/* عنوان البايت */}
            <span className="text-xs text-center text-gray-500 font-mono">
              Byte {byteIndex}
            </span>
            
            {/* حاوية البتات (8 بت في كل بايت) */}
            <div className="grid grid-cols-4 gap-2 p-3 bg-white/5 rounded-lg border border-white/5">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((bitOffset) => {
                // حساب رقم البت الفعلي من 0 لـ 31
                const globalIndex = byteIndex * 8 + bitOffset;
                const isActive = activeBit === globalIndex;
                const bitValue = bits[globalIndex];

                return (
                  <motion.button
                    key={globalIndex}
                    onClick={() => toggleBit(globalIndex)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    animate={{
                      backgroundColor: bitValue === 1 ? '#00ffff' : (isActive ? '#9945ff' : '#1f2937'),
                      boxShadow: bitValue === 1 
                        ? '0 0 10px #00ffff' 
                        : (isActive ? '0 0 15px #9945ff' : 'none'),
                    }}
                    className="w-8 h-8 rounded-sm flex items-center justify-center text-[10px] font-bold text-white transition-colors duration-200"
                  >
                    {/* رقم البت */}
                    <span className="opacity-50">{bitValue}</span>
                  </motion.button>
                );
              })}
            </div>
            
            {/* ترقيم البتات أسفل البايت */}
            <div className="flex justify-between px-1">
               <span className="text-[10px] text-gray-600">{byteIndex * 8}</span>
               <span className="text-[10px] text-gray-600">{(byteIndex * 8) + 7}</span>
            </div>
          </div>
        ))}
      </div>

      {/* أزرار التحكم */}
      <div className="mt-8 flex gap-4 z-10">
        <button
          onClick={() => setIsAnimating(!isAnimating)}
          className={`px-6 py-2 rounded-full font-bold transition-all ${
            isAnimating 
              ? 'bg-red-500 hover:bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]' 
              : 'bg-[#00ffff] hover:bg-[#00e0e0] text-black shadow-[0_0_20px_rgba(0,255,255,0.4)]'
          }`}
        >
          {isAnimating ? 'Stop Scan' : 'Start Scan Sequence'}
        </button>
      </div>

      {/* منطقة التعليق الصوتي (Dynamic Narration) */}
      <motion.div
        className="absolute bottom-4 bg-black/80 px-6 py-2 rounded-full border border-gray-700"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <p className="text-white text-sm dir-rtl">
          {isAnimating 
            ? "الكمبيوتر بيقرأ البتات دي ورا بعض بسرعة جداً..." 
            : "لما نغيّر قيمة في الخانة (0 أو 1)، ده بيغير شكل البيانات تماماً."}
        </p>
      </motion.div>

    </div>
  );
};

export default BitViewScene;