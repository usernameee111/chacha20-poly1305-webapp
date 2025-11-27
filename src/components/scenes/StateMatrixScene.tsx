import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// تعريف بيانات المصفوفة الـ 16
// الترتيب: 0-3 constants, 4-11 keys, 12 counter, 13-15 nonce
const matrixData = [
  // Row 0: Constants (Blue)
  { id: 'const0', label: 'CONST', val: '0x61707865', type: 'constant', color: 'bg-blue-400', index: 0 },
  { id: 'const1', label: 'CONST', val: '0x3320646e', type: 'constant', color: 'bg-blue-400', index: 1 },
  { id: 'const2', label: 'CONST', val: '0x79622d32', type: 'constant', color: 'bg-blue-400', index: 2 },
  { id: 'const3', label: 'CONST', val: '0x6b206574', type: 'constant', color: 'bg-blue-400', index: 3 },
  // Row 1 & 2: Key (Red/Coral)
  { id: 'key0', label: 'KEY 0', val: 'k[0]', type: 'key', color: 'bg-rose-500', index: 4 },
  { id: 'key1', label: 'KEY 1', val: 'k[1]', type: 'key', color: 'bg-rose-500', index: 5 },
  { id: 'key2', label: 'KEY 2', val: 'k[2]', type: 'key', color: 'bg-rose-500', index: 6 },
  { id: 'key3', label: 'KEY 3', val: 'k[3]', type: 'key', color: 'bg-rose-500', index: 7 },
  { id: 'key4', label: 'KEY 4', val: 'k[4]', type: 'key', color: 'bg-rose-500', index: 8 },
  { id: 'key5', label: 'KEY 5', val: 'k[5]', type: 'key', color: 'bg-rose-500', index: 9 },
  { id: 'key6', label: 'KEY 6', val: 'k[6]', type: 'key', color: 'bg-rose-500', index: 10 },
  { id: 'key7', label: 'KEY 7', val: 'k[7]', type: 'key', color: 'bg-rose-500', index: 11 },
  // Row 3: Counter (Green) & Nonce (Yellow)
  { id: 'cnt0', label: 'COUNT', val: '1', type: 'counter', color: 'bg-emerald-600', index: 12 }, // Counter at 12
  { id: 'nonce0', label: 'NONCE', val: 'n[0]', type: 'nonce', color: 'bg-yellow-400', index: 13 },
  { id: 'nonce1', label: 'NONCE', val: 'n[1]', type: 'nonce', color: 'bg-yellow-400', index: 14 },
  { id: 'nonce2', label: 'NONCE', val: 'n[2]', type: 'nonce', color: 'bg-yellow-400', index: 15 },
];

const StateMatrixScene: React.FC = () => {
  const [step, setStep] = useState(0);

  // نصوص الشرح حسب المرحلة
  const captions = [
    "بنبني لوحة من 16 مربع — دي مصفوفة الحالة (State Matrix).",
    "الصف الأول ثابت (Constants): قيم معروفة بتميز خوارزمية ChaCha.",
    "الصفين التانيين بياخدوا المفتاح (Key) بتاعنا، وده السر كله!",
    "آخر صف: العداد (Counter) بيبدأ بـ 1، وجنبه الرقم الخاص (Nonce).",
    "المصفوفة اكتملت! جاهزة لعملية التشفير."
  ];

  // دالة التقدم
  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));
  const reset = () => setStep(0);

  // مكون المربع الصغير (Cell)
  const Block = ({ item }: { item: typeof matrixData[0] }) => (
    <motion.div
      layoutId={item.id} // السحر كله هنا: نفس الآيدي بيتحرك من المكان القديم للجديد
      className={`${item.color} w-full h-16 md:h-20 rounded-lg flex flex-col items-center justify-center shadow-lg relative group cursor-help`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <span className="text-[10px] md:text-xs font-bold opacity-70 uppercase text-black/60 mix-blend-multiply">
        {item.label}
      </span>
      <span className="text-sm md:text-xl font-mono font-bold text-white drop-shadow-md">
        {item.val}
      </span>
      
      {/* Tooltip */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
        {item.type === 'constant' && "قيمة ثابتة لا تتغير"}
        {item.type === 'key' && "جزء من المفتاح السري (4 bytes)"}
        {item.type === 'counter' && "عداد البلوكات (يبدأ بـ 1)"}
        {item.type === 'nonce' && "رقم عشوائي لكل رسالة"}
      </div>
    </motion.div>
  );

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto p-4 bg-[#1a1a2e] rounded-xl min-h-[600px] relative">
      
      {/* منطقة العرض الرئيسية: مقسومة جزئين (Grid vs Sources) */}
      <div className="flex flex-col md:flex-row w-full gap-8 mt-4 flex-grow">
        
        {/* اليسار: المصفوفة 4x4 */}
        <div className="flex-1 bg-[#0a0a16]/50 p-6 rounded-2xl border border-white/10 flex flex-col items-center">
          <h3 className="text-[#00ffff] mb-4 font-mono text-lg">State Matrix (4x4)</h3>
          <div className="grid grid-cols-4 gap-3 w-full max-w-md aspect-square bg-[#0a0a16] p-3 rounded-xl border border-white/5">
            {/* عرض الأماكن الفارغة (Placeholders) */}
            {Array.from({ length: 16 }).map((_, i) => {
              // هل العنصر المفروض يكون وصل هنا؟
              const item = matrixData.find(d => d.index === i);
              const shouldShow = item && (
                (item.type === 'constant' && step >= 1) ||
                (item.type === 'key' && step >= 2) ||
                ((item.type === 'counter' || item.type === 'nonce') && step >= 3)
              );

              return (
                <div key={i} className="relative w-full h-full bg-white/5 rounded-lg border border-white/5 flex items-center justify-center">
                   <span className="absolute text-white/10 text-xs font-mono">{i}</span>
                   {shouldShow && item && <Block item={item} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* اليمين: المخزن (Sources) */}
        <div className="w-full md:w-64 flex flex-col gap-4 p-4 bg-white/5 rounded-xl">
          <h3 className="text-gray-400 text-sm font-mono text-center mb-2">Components Pool</h3>
          
          {/* Constants Group */}
          <div className="flex flex-wrap gap-2 justify-center min-h-[50px]">
            {step < 1 && matrixData.filter(i => i.type === 'constant').map(item => (
              <div key={item.id} className="w-12 h-12"><Block item={item} /></div>
            ))}
            {step >= 1 && <div className="text-xs text-green-400 w-full text-center">✓ Constants Set</div>}
          </div>

          <div className="h-px bg-white/10 my-2"></div>

          {/* Key Group */}
          <div className="flex flex-wrap gap-2 justify-center min-h-[100px]">
            {step < 2 && matrixData.filter(i => i.type === 'key').map(item => (
               <div key={item.id} className="w-12 h-12"><Block item={item} /></div>
            ))}
             {step >= 2 && <div className="text-xs text-green-400 w-full text-center">✓ Key Set</div>}
          </div>

          <div className="h-px bg-white/10 my-2"></div>

          {/* Counter & Nonce */}
          <div className="flex flex-wrap gap-2 justify-center min-h-[50px]">
            {step < 3 && matrixData.filter(i => ['counter', 'nonce'].includes(i.type)).map(item => (
               <div key={item.id} className="w-12 h-12"><Block item={item} /></div>
            ))}
             {step >= 3 && <div className="text-xs text-green-400 w-full text-center">✓ Inputs Set</div>}
          </div>
        </div>
      </div>

      {/* منطقة التحكم والتعليق الصوتي */}
      <div className="w-full mt-8 flex flex-col items-center gap-4 z-10">
        {/* Caption Box */}
        <motion.div 
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/60 px-6 py-3 rounded-full backdrop-blur-md border border-[#9945ff]/30"
        >
          <p className="text-white text-center dir-rtl font-medium">{captions[step]}</p>
        </motion.div>

        {/* Controls */}
        <div className="flex gap-4">
            <button onClick={reset} className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 text-white text-sm transition-colors">
            Reset
            </button>
            <div className="flex gap-2">
                <button 
                onClick={prevStep} 
                disabled={step === 0}
                className="px-6 py-2 rounded bg-[#9945ff] disabled:opacity-50 hover:bg-[#8031e6] text-white font-bold transition-transform active:scale-95"
                >
                Back
                </button>
                <button 
                onClick={nextStep} 
                disabled={step === 4}
                className="px-6 py-2 rounded bg-[#00ffff] disabled:opacity-50 text-black hover:bg-[#00e0e0] font-bold transition-transform active:scale-95 shadow-[0_0_15px_rgba(0,255,255,0.4)]"
                >
                {step === 4 ? 'Done' : 'Next Step'}
                </button>
            </div>
        </div>
      </div>

    </div>
  );
};

export default StateMatrixScene;