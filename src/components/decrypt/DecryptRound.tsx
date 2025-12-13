import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCw } from 'lucide-react';

const GROUPS = {
  column: [
    [0, 4, 8, 12],
    [1, 5, 9, 13],
    [2, 6, 10, 14],
    [3, 7, 11, 15]
  ],
  diagonal: [
    [0, 5, 10, 15],
    [1, 6, 11, 12],
    [2, 7, 8, 13],
    [3, 4, 9, 14]
  ]
};

const COLORS = ['bg-rose-500', 'bg-blue-500', 'bg-emerald-500', 'bg-yellow-500'];

const DecryptionRoundsScene: React.FC = () => {
  const [roundCount, setRoundCount] = useState(20); // نبدأ من آخر Round
  const [roundType, setRoundType] = useState<'column' | 'diagonal' | null>(null);
  const [isUnmixing, setIsUnmixing] = useState(false);

  useEffect(() => {
    if (!isUnmixing) return;

    let currentRound = roundCount;

    const runLoop = () => {
      if (currentRound <= 0) {
        setIsUnmixing(false);
        setRoundType(null);
        setRoundCount(0);
        return;
      }

      // تحديد نوع الجولة (عمود أو قطري) بالعكس
      const isCol = currentRound % 2 === 0;
      setRoundType(isCol ? 'column' : 'diagonal');
      setRoundCount(currentRound);

      const speed = Math.max(100, 800 - ((20 - currentRound) * 35));

      setTimeout(() => {
        currentRound--;
        runLoop();
      }, speed);
    };

    runLoop();
  }, [isUnmixing]);

  const getCellColor = (index: number) => {
    if (!roundType) return 'bg-white/5 border-white/10';
    const groups = GROUPS[roundType];
    const groupIndex = groups.findIndex(group => group.includes(index));
    if (groupIndex !== -1) {
      return `${COLORS[groupIndex]} border-white shadow-[0_0_15px_rgba(255,255,255,0.3)] scale-105 z-10`;
    }
    return 'bg-white/5 opacity-30';
  };

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto py-8 bg-[#1a1a2e] rounded-xl relative min-h-[600px]">
      
      <div className="flex items-center gap-6 mb-8">
        <div className="text-center">
          <h3 className="text-gray-400 text-sm uppercase tracking-widest">Rounds Remaining</h3>
          <div className="text-6xl font-black text-[#00ffff] font-mono mt-2">
            {roundCount}<span className="text-2xl text-gray-500">/20</span>
          </div>
        </div>

        <div className={`px-6 py-2 rounded-lg border transition-all duration-300 ${
          roundType === 'column' ? 'bg-rose-500/20 border-rose-500 text-rose-300' :
          roundType === 'diagonal' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-300' :
          'border-gray-700 text-gray-500'
        }`}>
          {roundType === 'column' && "↕ UNMIX COLUMN"}
          {roundType === 'diagonal' && "⤡ UNMIX DIAGONAL"}
          {!roundType && roundCount === 0 ? "DONE!" : "WAITING..."}
        </div>
      </div>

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

      {roundType && (
        <div className="flex gap-4 mt-6 text-xs text-gray-400">
          <div className="flex items-center gap-2"><div className={`w-3 h-3 rounded-full ${COLORS[0]}`}></div> Group A</div>
          <div className="flex items-center gap-2"><div className={`w-3 h-3 rounded-full ${COLORS[1]}`}></div> Group B</div>
          <div className="flex items-center gap-2"><div className={`w-3 h-3 rounded-full ${COLORS[2]}`}></div> Group C</div>
          <div className="flex items-center gap-2"><div className={`w-3 h-3 rounded-full ${COLORS[3]}`}></div> Group D</div>
        </div>
      )}

      <div className="mt-10 flex flex-col items-center gap-4 w-full max-w-2xl px-4">
        <motion.div 
          className="bg-[#00ffff]/10 border border-[#00ffff]/30 p-4 rounded-xl w-full text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-white dir-rtl">
            {roundCount === 20 && "جاهزين لفك الخلط؟ نرجع كل قيمة لمكانها الأصلي خطوة خطوة."}
            {roundType === 'column' && "بنرجع الأعمدة لعكس التأثير."}
            {roundType === 'diagonal' && "بنرجع القطر لعكس الخلط."}
            {roundCount === 0 && "تمام! كل الخانات رجعت لمكانها الأصلي."}
          </p>
        </motion.div>

        <button
          onClick={() => { setRoundCount(20); setIsUnmixing(true); }}
          disabled={isUnmixing}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold text-lg transition-all ${
            isUnmixing 
            ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
            : 'bg-[#9945ff] text-white hover:bg-[#8031e6] hover:scale-105 shadow-[0_0_20px_rgba(153,69,255,0.4)]'
          }`}
        >
          {isUnmixing ? <RotateCw className="animate-spin" /> : <Play fill="currentColor" />}
          {isUnmixing ? 'Unmixing in progress...' : roundCount === 0 ? 'Start Over' : 'Start Unmix'}
        </button>
      </div>
    </div>
  );
};

export default DecryptionRoundsScene;
