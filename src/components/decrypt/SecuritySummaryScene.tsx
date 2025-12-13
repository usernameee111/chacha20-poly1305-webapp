import React from 'react';
import { motion } from 'framer-motion';
import { Unlock, Key, Zap, RefreshCcw, CheckCircle } from 'lucide-react';

const DecryptionSummaryScene: React.FC = () => {
  
  const steps = [
    {
      id: 1,
      title: "Receive Ciphertext",
      desc: "استلم النص المشفر من المرسل. ده زي رسالة محمية مغلّفة بإحكام.",
      icon: Unlock,
      color: "bg-purple-500/20 border-purple-500 text-purple-300"
    },
    {
      id: 2,
      title: "Generate Keystream",
      desc: "توليد الـ keystream باستخدام نفس المفتاح والـ nonce.",
      icon: Key,
      color: "bg-yellow-500/20 border-yellow-500 text-yellow-300"
    },
    {
      id: 3,
      title: "Apply XOR",
      desc: "تطبيق عملية XOR بين الـ Ciphertext والـ Keystream لفك التشفير.",
      icon: Zap,
      color: "bg-[#00ffff]/20 border-[#00ffff] text-[#00ffff]"
    },
    {
      id: 4,
      title: "Get Plaintext",
      desc: "النص الأصلي ظهر الآن. تأكد إن البيانات سليمة وجاهزة للاستخدام.",
      icon: CheckCircle,
      color: "bg-green-500/20 border-green-500 text-green-300"
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl min-h-[600px] overflow-hidden">
      
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <div className="flex justify-center mb-4">
            <Unlock size={64} className="text-[#00ffff]" />
        </div>
        <h2 className="text-4xl text-white font-bold mb-2">Decryption Complete!</h2>
        <p className="text-gray-400">عملية فك التشفير تمت بنجاح، والبيانات أصبحت جاهزة.</p>
      </motion.div>

      {/* شبكة البطاقات */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full px-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.id}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.3, type: "spring" }}
            whileHover={{ scale: 1.05 }}
            className={`p-6 rounded-2xl border-2 ${step.color} flex flex-col items-center text-center shadow-lg cursor-default`}
          >
            <div className="mb-4 p-4 bg-black/20 rounded-full">
                <step.icon size={40} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
            <p className="text-sm opacity-90 dir-rtl leading-relaxed">
              {step.desc}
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

export default DecryptionSummaryScene;
