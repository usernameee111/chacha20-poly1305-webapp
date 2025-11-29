import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Zap, RefreshCw, ArrowDown } from 'lucide-react';

// تعريف الحالة الأولية للأصدقاء الأربعة
const initialValues = { a: 5, b: 7, c: 9, d: 12 };

// خطوات الـ Quarter Round القياسية
// Type: add | xor | rotate
// Targets: مين بيأثر على مين (source -> target)
const sequence = [
  { type: 'add', src: 'b', dest: 'a', desc: 'Add: نجمع قيمة B على A' },
  { type: 'xor', src: 'a', dest: 'd', desc: 'XOR: نخلط A مع D بشرارة كهرباء' },
  { type: 'rotate', src: 'd', dest: 'd', desc: 'Rotate: نلف D عشان نلخبط ترتيب البتات' },
  // تكرار النمط لباقي العناصر (c, d, b...)
  { type: 'add', src: 'd', dest: 'c', desc: 'Add: نجمع قيمة D على C' },
  { type: 'xor', src: 'c', dest: 'b', desc: 'XOR: نخلط C مع B' },
  { type: 'rotate', src: 'b', dest: 'b', desc: 'Rotate: نلف B شوية' },
];

const QuarterRoundScene: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);
  const [vals, setVals] = useState(initialValues);
  const [activeAnim, setActiveAnim] = useState<string | null>(null);

  const currentOp = sequence[stepIndex];

  // دالة تحويل الرقم لباينري للعرض
  const toBin = (n: number) => n.toString(2).padStart(8, '0');

  // تنفيذ العملية الحسابية وتحديث القيم
  const executeStep = () => {
    const { type, src, dest } = currentOp;
    setActiveAnim(type);

    setTimeout(() => {
      setVals((prev: any) => {
        const next = { ...prev };
        if (type === 'add') {
          next[dest] = (prev[dest] + prev[src]) % 256; // Modulo 256 for visualization simplicity
        } else if (type === 'xor') {
          next[dest] = prev[dest] ^ prev[src];
        } else if (type === 'rotate') {
          // محاكاة تدوير بسيط للأرقام الصغيرة
          next[dest] = ((prev[dest] << 1) | (prev[dest] >> 7)) & 0xFF;
        }
        return next;
      });
      setActiveAnim(null);
      
      // الانتقال للخطوة التالية تلقائياً بعد انتهاء الأنيميشن
      if (stepIndex < sequence.length - 1) {
         // اختياري: لو عايزاه أوتوماتيك شيلي الكومنت ده
         // setTimeout(() => setStepIndex(s => s + 1), 1000); 
      }
    }, 1000); // مدة الأنيميشن
  };

  const handleNext = () => {
    if (stepIndex < sequence.length - 1) {
      setStepIndex(prev => prev + 1);
    } else {
      // Reset loop
      setStepIndex(0);
      setVals(initialValues);
    }
  };

  // التأثير عند تغيير الخطوة: نفذ العملية
  useEffect(() => {
    executeStep();
  }, [stepIndex]);

  // مكون الدائرة (The Friend Node)
  const Node = ({ id, label, color, val }: { id: string, label: string, color: string, val: number }) => {
    const isTarget = currentOp.dest === id;
    const isSource = currentOp.src === id;
    const isRotating = activeAnim === 'rotate' && isTarget;
    const isXorTarget = activeAnim === 'xor' && isTarget;

    return (
      <motion.div
        layout
        className={`relative w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 shadow-xl z-10 transition-colors duration-500
          ${isTarget ? 'border-white scale-110' : `border-${color}-500 scale-100`}
          ${color === 'teal' ? 'bg-teal-900/80' : ''}
          ${color === 'purple' ? 'bg-purple-900/80' : ''}
          ${color === 'rose' ? 'bg-rose-900/80' : ''}
          ${color === 'yellow' ? 'bg-yellow-900/80' : ''}
        `}
        animate={isRotating ? { rotate: 360 } : { rotate: 0 }}
        transition={{ duration: 0.8, ease: "backInOut" }}
      >
        <span className="text-xs font-bold text-gray-400 absolute top-2">{label}</span>
        <span className="text-2xl font-mono text-white font-bold">{val}</span>
        <span className="text-[10px] font-mono text-gray-500">{toBin(val)}</span>

        {/* تأثير الشرارة للـ XOR */}
        <AnimatePresence>
          {isXorTarget && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1.5 }}
              exit={{ opacity: 0 }}
              className="absolute text-yellow-400"
            >
              <Zap size={40} fill="currentColor" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* أيقونة العملية بجانب الدائرة */}
        {isTarget && activeAnim && (
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: -35 }}
                className="absolute bg-white text-black rounded-full p-1"
            >
                {activeAnim === 'add' && <Plus size={16} />}
                {activeAnim === 'xor' && <Zap size={16} />}
                {activeAnim === 'rotate' && <RefreshCw size={16} />}
            </motion.div>
        )}
      </motion.div>
    );
  };

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto py-10 bg-[#1a1a2e] rounded-xl relative min-h-[600px]">
      
      {/* العنوان */}
      <h2 className="text-2xl text-[#00ffff] font-bold mb-8">Quarter Round (The Mixer)</h2>

      {/* منطقة العمليات (الدوائر) */}
      <div className="relative flex flex-col gap-8 items-center">
        
        {/* أسهم التوصيل (SVG Line) - بتترسم ديناميكياً */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#666" />
            </marker>
          </defs>
          {/* سهم بسيط بيظهر فقط وقت الـ Add / Xor */}
          {activeAnim && activeAnim !== 'rotate' && (
             <motion.line
               x1="50%" y1={currentOp.src === 'a' ? '10%' : currentOp.src === 'b' ? '35%' : currentOp.src === 'c' ? '60%' : '85%'} // تقريبي
               x2="50%" y2={currentOp.dest === 'a' ? '10%' : currentOp.dest === 'b' ? '35%' : currentOp.dest === 'c' ? '60%' : '85%'} // تقريبي
               stroke="#00ffff"
               strokeWidth="4"
               strokeDasharray="10,10"
               initial={{ pathLength: 0, opacity: 0 }}
               animate={{ pathLength: 1, opacity: 1 }}
               markerEnd="url(#arrowhead)"
             />
          )}
        </svg>

        {/* Nodes */}
        <Node id="a" label="Friend A" color="teal" val={vals.a} />
        <ArrowDown className="text-gray-700" size={20} />
        
        <Node id="b" label="Friend B" color="rose" val={vals.b} />
        <ArrowDown className="text-gray-700" size={20} />

        <Node id="c" label="Friend C" color="purple" val={vals.c} />
        <ArrowDown className="text-gray-700" size={20} />

        <Node id="d" label="Friend D" color="yellow" val={vals.d} />

      </div>

      {/* لوحة الشرح الجانبية (شرح العملية الحالية) */}
      <div className="absolute right-4 top-1/4 w-64 bg-black/50 p-4 rounded-xl border border-white/10 backdrop-blur-sm hidden md:block">
        <h4 className="text-[#9945ff] font-bold mb-2">العملية الحالية:</h4>
        <div className="flex items-center gap-2 text-xl font-mono text-white mb-2">
            {currentOp.type === 'add' && <Plus className="text-green-400" />}
            {currentOp.type === 'xor' && <Zap className="text-yellow-400" />}
            {currentOp.type === 'rotate' && <RefreshCw className="text-blue-400" />}
            <span>{currentOp.type.toUpperCase()}</span>
        </div>
        
        {/* تفاصيل الباينري وقت الـ XOR */}
        {activeAnim === 'xor' && (
            <div className="bg-white/5 p-2 rounded text-xs font-mono text-gray-300">
                <div className="flex justify-between"><span>Src:</span> <span>{toBin(vals[currentOp.src as keyof typeof vals])}</span></div>
                <div className="flex justify-between"><span>Dest:</span> <span>{toBin(vals[currentOp.dest as keyof typeof vals])}</span></div>
                <div className="border-t border-gray-600 my-1"></div>
                <div className="flex justify-between text-yellow-400 font-bold"><span>Result:</span> <span>{toBin(vals[currentOp.dest as keyof typeof vals] ^ vals[currentOp.src as keyof typeof vals])}</span></div>
            </div>
        )}
      </div>

      {/* أزرار التحكم والتعليق الصوتي */}
      <div className="mt-12 flex flex-col items-center gap-4 z-20">
         <motion.div 
            key={stepIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#9945ff]/20 border border-[#9945ff] px-6 py-2 rounded-full"
         >
             <p className="text-white dir-rtl">{currentOp.desc}</p>
         </motion.div>

         <button
            onClick={handleNext}
            disabled={!!activeAnim} // تعطيل الزر أثناء الحركة
            className="bg-[#00ffff] text-black font-bold px-8 py-3 rounded-lg hover:bg-[#00e0e0] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all active:scale-95"
         >
            {stepIndex === sequence.length - 1 ? 'Start Over' : 'Next Move'}
         </button>
      </div>

    </div>
  );
};

export default QuarterRoundScene;