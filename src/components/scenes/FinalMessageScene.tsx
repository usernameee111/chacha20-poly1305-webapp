import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Server, ShieldCheck, MessageSquare, Zap } from 'lucide-react';

// مكون يمثل كتلة بيانات (Ciphertext, Tag, Nonce)
const DataBlock = ({ label, color, icon: Icon, delay }: any) => (
  <motion.div
    initial={{ y: 50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay, type: "spring", stiffness: 120 }}
    className={`flex items-center gap-2 p-3 rounded-lg border-2 ${color} shadow-lg relative z-10`}
  >
    <Icon size={20} />
    <span className="font-bold text-sm uppercase tracking-wider">{label}</span>
  </motion.div>
);

const FinalMessageScene: React.FC = () => {
  // مراحل المشهد: 0: عرض المكونات, 1: التجميع في الظرف, 2: الإرسال, 3: الوصول
  const [stage, setStage] = useState(0);

  // التحكم في تسلسل المراحل أوتوماتيكياً
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (stage === 0) {
      timer = setTimeout(() => setStage(1), 2000); // بعد ظهور المكونات، ابدأ التجميع
    } else if (stage === 1) {
      timer = setTimeout(() => setStage(2), 1500); // بعد التجميع، ابدأ الإرسال
    } else if (stage === 2) {
      timer = setTimeout(() => setStage(3), 2500); // بعد مدة الإرسال، اعتبرها وصلت
    }
    return () => clearTimeout(timer);
  }, [stage]);

  // إعادة تشغيل المشهد
  const handleRestart = () => setStage(0);

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl relative min-h-[600px] overflow-hidden">
      
      <h2 className="text-3xl text-[#00ffff] font-bold mb-2">Final Message Assembly & Transmission</h2>
      <p className="text-gray-400 text-center mb-12 max-w-2xl dir-rtl">
        المرحلة الأخيرة: تجميع كل القطع وإرسالها عبر الشبكة بأمان.
      </p>

      {/* حاوية العناصر والشبكة */}
      <div className="relative flex flex-col md:flex-row items-center justify-between w-full px-4 md:px-16 flex-grow">
        
        {/* منطقة التجميع (المرسل) */}
        <div className="relative flex flex-col items-center gap-4 z-20">
          {/* المكونات الثلاثة (تظهر في المرحلة 0 وتختفي عند التجميع في 1) */}
          <AnimatePresence>
            {stage === 0 && (
              <div className="flex flex-col gap-3">
                <DataBlock label="Nonce (IV)" color="bg-yellow-500/20 border-yellow-500 text-yellow-300" icon={Zap} delay={0.1} />
                <DataBlock label="Ciphertext" color="bg-purple-500/20 border-purple-500 text-purple-300" icon={MessageSquare} delay={0.3} />
                <DataBlock label="Auth Tag" color="bg-[#00ffff]/20 border-[#00ffff] text-[#00ffff]" icon={ShieldCheck} delay={0.5} />
              </div>
            )}
          </AnimatePresence>
          
          {/* ظرف الرسالة (يظهر ويتجمع فيه البيانات) */}
          <motion.div
            layout // لتفعيل حركة التجميع السلسة
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
              scale: stage >= 1 ? 1 : 0.8, 
              opacity: 1,
              // حركة اهتزاز بسيطة عند التجميع
              rotate: stage === 1 ? [0, -2, 2, 0] : 0 
            }}
            transition={{ type: "spring", stiffness: 150 }}
            className={`relative flex items-center justify-center w-32 h-24 md:w-40 md:h-32 bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl border-4 border-blue-400 shadow-2xl z-10 transition-all duration-500
                ${stage >= 2 ? 'opacity-0' : ''} // يختفي الظرف الكبير عند بدء الإرسال ليحل محله الصغير المتحرك
            `}
          >
            <Mail size={48} className="text-white" />
            {stage >= 1 && (
               <motion.div 
                 initial={{ opacity: 0, scale: 1.5 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="absolute top-1 right-1 w-4 h-4 bg-[#00ffff] rounded-full shadow-[0_0_10px_#00ffff]" 
               />
            )}
             <span className="absolute -bottom-6 font-mono text-sm text-blue-300">SECURE ENVELOPE</span>
          </motion.div>
        </div>

        {/* الشبكة (مسار الحركة) */}
        <div className="flex-grow relative h-2 md:h-auto w-full md:w-auto flex items-center justify-center my-8 md:my-0">
            {/* خطوط الشبكة الخلفية */}
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-20">
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#00ffff] to-transparent"></div>
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#9945ff] to-transparent mt-2"></div>
            </div>

            {/* الرسالة الطائرة (تظهر في المرحلة 2 وتتحرك) */}
            {stage >= 2 && stage < 3 && (
                <motion.div
                    initial={{ x: '-40%' }} // بداية تقريبية من عند المرسل
                    animate={{ x: '40%' }} // نهاية تقريبية عند المستقبل
                    transition={{ duration: 2, ease: "easeInOut" }}
                    className="absolute z-30 p-3 bg-[#00ffff] rounded-full shadow-[0_0_25px_#00ffff]"
                >
                    <Mail size={24} className="text-black animate-pulse" />
                </motion.div>
            )}
        </div>

        {/* المستقبل (Server) */}
        <div className="relative flex flex-col items-center z-20">
          <motion.div
            animate={{ 
              // تأثير وميض عند الوصول (المرحلة 3)
              boxShadow: stage === 3 ? ['0 0 0px #00ffff', '0 0 50px #00ffff', '0 0 20px #00ffff'] : 'none',
              scale: stage === 3 ? [1, 1.1, 1] : 1
            }}
            transition={{ duration: 0.5 }}
            className="w-24 h-24 md:w-32 md:h-32 bg-gray-800 rounded-xl border-4 border-gray-600 flex items-center justify-center shadow-xl"
          >
            <Server size={48} className={stage === 3 ? "text-[#00ffff]" : "text-gray-400"} />
          </motion.div>
          <span className="absolute -bottom-6 font-mono text-sm text-gray-400">RECEIVER</span>
          
          {/* رسالة تأكيد الوصول */}
          <AnimatePresence>
            {stage === 3 && (
                <motion.div 
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute -top-12 bg-[#00ffff]/20 border border-[#00ffff] text-[#00ffff] px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap"
                >
                    MESSAGE RECEIVED & VERIFIED!
                </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* التحكم والتعليق الصوتي */}
      <div className="mt-auto flex flex-col items-center gap-6 z-20 w-full px-4 pb-6">
         {/* شريط التعليق المتغير */}
         <motion.div 
            key={stage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-black/60 backdrop-blur border border-gray-600 px-6 py-4 rounded-full text-center max-w-3xl flex items-center justify-center min-h-[60px]"
         >
             <p className="text-white dir-rtl text-lg md:text-xl">
                {stage === 0 && "بنجمع كل حاجة: النص المشفر (Ciphertext)، ورقم الـ Nonce، وأهم حاجة الـ Tag الذهبي."}
                {stage === 1 && "بنحطهم كلهم في غلاف رسالة آمن ومقفول."}
                {stage === 2 && "الرسالة بتطير عبر الشبكة... في طريقها للمستقبل."}
                {stage === 3 && "وصلت! المستقبل بيستخدم الـ Tag عشان يتأكد إن الرسالة سليمة ومحدش لعب فيها."}
             </p>
         </motion.div>

         {/* زر إعادة التشغيل */}
         {stage === 3 && (
            <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={handleRestart}
                className="px-8 py-3 rounded-full font-bold text-lg bg-gradient-to-r from-[#00ffff] to-[#9945ff] text-white shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-transform active:scale-95 flex items-center gap-2"
            >
                Replay Animation <Zap size={20} />
            </motion.button>
         )}
      </div>
    </div>
  );
};

export default FinalMessageScene;