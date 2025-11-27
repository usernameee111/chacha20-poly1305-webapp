import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCw, CheckCircle2 } from 'lucide-react';

// تعريف المجموعات (مين بيشتغل مع مين)
const GROUPS = {
  column: [
    [0, 4, 8, 12],  // Column 1
    [1, 5, 9, 13],  // Column 2
    [2, 6, 10, 14], // Column 3
    [3, 7, 11, 15]  // Column 4
  ],
  diagonal: [
    [0, 5, 10, 15], // Diagonal 1 (Main)
    [1, 6, 11, 12], // Diagonal 2 (Shifted)
    [2, 7, 8, 13],  // Diagonal 3 (Shifted)
    [3, 4, 9, 14]   // Diagonal 4 (Shifted)
  ]
};

const COLORS = ['bg-rose-500', 'bg-blue-500', 'bg-emerald-500', 'bg-yellow-500'];

const RoundsScene: React.FC = () => {
  const [roundCount, setRoundCount] = useState(0);
  const [roundType, setRoundType] = useState<'column' | 'diagonal' | null>(null);
  const [isMixing, setIsMixing] = useState(false);

  // منطق الأنيميشن المتتابع
  useEffect(() => {
    if (!isMixing) return;

    let currentRound = 0;
    
    const runLoop = () => {
      if (currentRound >= 20) {
        setIsMixing(false);
        setRoundType(null);
        setRoundCount(20);
        return;
      }

      // تحديد نوع الجولة (زوجي = عمود، فردي = قطري)
      // Round 1 (index 0) -> Column (Actually standard says: Odd=Col, Even=Diag, but we sim 20 steps)
      // للتبسيط: الخطوة الأولى عمود، التانية قطري
      const isCol = currentRound % 2 === 0;
      setRoundType(isCol ? 'column' : 'diagonal');
      setRoundCount(currentRound + 1);

      // تسريع الزمن كل ما نقرب من النهاية
      const speed = Math.max(100, 800 - (currentRound * 35)); // يبدأ بطيء (800ms) ويسرع

      setTimeout(() => {
        currentRound++;
        runLoop(); // استدعاء ذاتي للخطوة اللي بعدها
      }, speed);
    };

    runLoop();

  }, [isMixing]);

  // دالة مساعدة لمعرفة لون الخلية الحالية
  const getCellColor = (index: number) => {
    if (!roundType) return 'bg-white/5 border-white/10'; // الحالة العادية

    const groups = GROUPS[roundType];
    // شوف الخلية دي موجودة في انهي مجموعة (0, 1, 2, or 3)
    const groupIndex = groups.findIndex(group => group.includes(index));
    
    if (groupIndex !== -1) {
      return `${COLORS[groupIndex]} border-white shadow-[0_0_15px_rgba(255,255,255,0.3)] scale-105 z-10`;
    }
    return 'bg-white/5 opacity-30'; // الخلايا غير النشطة (نظرياً كلهم نشطين في نفس الوقت)
  };

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto py-8 bg-[#1a1a2e] rounded-xl relative min-h-[600px]">
      
      {/* العداد الكبير */}
      <div className="flex items-center gap-6 mb-8">
        <div className="text-center">
            <h3 className="text-gray-400 text-sm uppercase tracking-widest">Rounds Completed</h3>
            <div className="text-6xl font-black text-[#00ffff] font-mono mt-2">
                {roundCount}<span className="text-2xl text-gray-500">/20</span>
            </div>
        </div>
        
        {/* مؤشر نوع الجولة */}
        <div className={`px-6 py-2 rounded-lg border transition-all duration-300 ${
            roundType === 'column' ? 'bg-rose-500/20 border-rose-500 text-rose-300' :
            roundType === 'diagonal' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-300' :
            'border-gray-700 text-gray-500'
        }`}>
            {roundType === 'column' && "↕ COLUMN ROUND"}
            {roundType === 'diagonal' && "⤡ DIAGONAL ROUND"}
            {!roundType && roundCount === 20 ? "DONE!" : "WAITING..."}
        </div>
      </div>

      {/* الشبكة 4x4 */}
      <div className="grid grid-cols-4 gap-3 p-4 bg-black/40 rounded-2xl border border-white/10 shadow-2xl">
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.div
            key={i}
            className={`w-14 h-14 md:w-20 md:h-20 rounded-lg flex items-center justify-center border-2 transition-all duration-200 ${getCellColor(i)}`}
          >
            <span className="text-white/80 font-mono text-xs md:text-sm">{i}</span>
          </motion.div>
        ))}
      </div>

      {/* مفتاح الألوان (Legend) يظهر فقط أثناء التشغيل */}
      {roundType && (
          <div className="flex gap-4 mt-6 text-xs text-gray-400">
              <div className="flex items-center gap-2"><div className={`w-3 h-3 rounded-full ${COLORS[0]}`}></div> Group A</div>
              <div className="flex items-center gap-2"><div className={`w-3 h-3 rounded-full ${COLORS[1]}`}></div> Group B</div>
              <div className="flex items-center gap-2"><div className={`w-3 h-3 rounded-full ${COLORS[2]}`}></div> Group C</div>
              <div className="flex items-center gap-2"><div className={`w-3 h-3 rounded-full ${COLORS[3]}`}></div> Group D</div>
          </div>
      )}

      {/* التحكم والتعليق */}
      <div className="mt-10 flex flex-col items-center gap-4 w-full max-w-2xl px-4">
        <motion.div 
            className="bg-[#00ffff]/10 border border-[#00ffff]/30 p-4 rounded-xl w-full text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <p className="text-white dir-rtl">
                {roundCount === 0 && "جاهزين نخلط المصفوفة؟ محتاجين 20 جولة (10 عواميد و 10 مايلين)."}
                {roundType === 'column' && "بنخلط كل عمود مع بعضه.. القيم بتتحرك فوق وتحت."}
                {roundType === 'diagonal' && "دلوقتي بنخلط بالمايل (Diagonals) عشان القيم تنتشر في كل مكان!"}
                {roundCount === 20 && "تمام! بعد 20 جولة، كل خانة اتأثرت بكل الخانات التانية. ده اسمه Diffusion."}
            </p>
        </motion.div>

        <button
            onClick={() => { setRoundCount(0); setIsMixing(true); }}
            disabled={isMixing}
            className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold text-lg transition-all ${
                isMixing 
                ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                : 'bg-[#9945ff] text-white hover:bg-[#8031e6] hover:scale-105 shadow-[0_0_20px_rgba(153,69,255,0.4)]'
            }`}
        >
            {isMixing ? <RotateCw className="animate-spin" /> : <Play fill="currentColor" />}
            {isMixing ? 'Mixing in progress...' : roundCount === 20 ? 'Mix Again' : 'Start 20 Rounds'}
        </button>
      </div>

    </div>
  );
};

export default RoundsScene;