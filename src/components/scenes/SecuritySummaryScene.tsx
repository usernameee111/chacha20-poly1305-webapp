import React from 'react';
import { motion } from 'framer-motion';
import { VenetianMask, Key, Fingerprint, Award, RefreshCcw } from 'lucide-react';

const SecuritySummaryScene: React.FC = () => {
  
  // بيانات البطاقات
  const tips = [
    {
      id: 1,
      title: "Nonce Uniqueness",
      desc: "أوعى تستخدم نفس الـ Nonce مرتين مع نفس المفتاح. ده زي إنك تلبس نفس القناع في حفلتين، الناس هتعرفك!",
      icon: VenetianMask,
      color: "bg-yellow-500/20 border-yellow-500 text-yellow-300"
    },
    {
      id: 2,
      title: "Key Secrecy",
      desc: "المفتاح (256-bit) هو سرك الحربي. لو حد عرفه، يقدر يفك كل رسايلك القديمة والجديدة.",
      icon: Key,
      color: "bg-red-500/20 border-red-500 text-red-300"
    },
    {
      id: 3,
      title: "Integrity (The Tag)",
      desc: "الـ Tag (البصمة) أهميته زي التشفير بالظبط. هو اللي بيمنع الهكر إنه يعدل رسايلك في الطريق.",
      icon: Fingerprint,
      color: "bg-[#00ffff]/20 border-[#00ffff] text-[#00ffff]"
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl relative min-h-[600px] overflow-hidden">
      
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <div className="flex justify-center mb-4">
            <Award size={64} className="text-[#9945ff]" />
        </div>
        <h2 className="text-4xl text-white font-bold mb-2">Congratulations!</h2>
        <p className="text-gray-400">رحلة تعلم ChaCha20-Poly1305 اكتملت بنجاح.</p>
      </motion.div>

      {/* شبكة البطاقات */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-6">
        {tips.map((tip, i) => (
          <motion.div
            key={tip.id}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.3, type: "spring" }}
            whileHover={{ scale: 1.05 }}
            className={`p-6 rounded-2xl border-2 ${tip.color} flex flex-col items-center text-center shadow-lg cursor-default`}
          >
            <div className="mb-4 p-4 bg-black/20 rounded-full">
                <tip.icon size={40} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">{tip.title}</h3>
            <p className="text-sm opacity-90 dir-rtl leading-relaxed">
              {tip.desc}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 1.5 }}
        className="mt-16"
      >
         <button 
            onClick={() => window.location.reload()} 
            className="flex items-center gap-2 px-8 py-3 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-colors"
         >
            <RefreshCcw size={20} /> Restart Experience
         </button>
      </motion.div>

    </div>
  );
};

export default SecuritySummaryScene;