import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Key, Unlock } from "lucide-react";

const DecryptionScene: React.FC = () => {
  const [step, setStep] = useState(0);

  // بيانات تجريبية
  const ciphertext = ["48", "65", "23", "9A", "F1"];
  const keystream = ["20", "12", "77", "CD", "A0"];
  const plaintext = ciphertext.map((c, i) =>
    ("0" + (parseInt(c, 16) ^ parseInt(keystream[i], 16)).toString(16)).slice(-2).toUpperCase()
  );

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl min-h-[600px]">
      
      <h2 className="text-3xl text-[#00ffff] font-bold mb-8">
        Decryption Process (XOR)
      </h2>

      {/* Step 1 – Ciphertext */}
      <div className="flex flex-col items-center gap-4">

        {/* Ciphertext */}
        <motion.div
          animate={{ scale: step >= 0 ? 1 : 0 }}
          className="p-6 bg-gray-800 border border-gray-600 rounded-xl flex flex-col items-center"
        >
          <Lock size={32} className="text-gray-400" />
          <p className="text-white font-bold mb-2">Ciphertext</p>
          <div className="flex gap-2">
            {ciphertext.map((b, i) => (
              <motion.div
                key={i}
                animate={{ y: step > 0 ? 0 : -6 }}
                className="px-3 py-1 bg-black/40 rounded text-[#00ffff] font-mono"
              >
                {b}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Step arrow */}
        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#00ffff] text-xl"
          >
            ↓
          </motion.div>
        )}

        {/* Keystream */}
        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 bg-gray-800 border border-gray-600 rounded-xl flex flex-col items-center"
          >
            <Key size={32} className="text-yellow-300" />
            <p className="text-yellow-300 font-bold mb-2">Keystream</p>
            <div className="flex gap-2">
              {keystream.map((b, i) => (
                <motion.div
                  key={i}
                  transition={{ delay: i * 0.15 }}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-3 py-1 bg-black/40 rounded text-yellow-300 font-mono"
                >
                  {b}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* XOR Animation */}
        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#00ffff] text-2xl font-bold"
          >
            XOR →
          </motion.div>
        )}

        {/* Plaintext */}
        {step >= 3 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="p-6 bg-[#00ffff]/20 border border-[#00ffff] rounded-xl flex flex-col items-center mt-4"
          >
            <Unlock size={32} className="text-[#00ffff]" />
            <p className="text-[#00ffff] font-bold mb-2">Plaintext</p>

            <div className="flex gap-2">
              {plaintext.map((b, i) => (
                <motion.div
                  key={i}
                  transition={{ delay: i * 0.15 }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="px-3 py-1 bg-black/40 rounded text-white font-mono"
                >
                  {b}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

      </div>

      {/* Narration */}
      <div className="mt-10 bg-black/60 border border-gray-600 px-6 py-3 rounded-full text-white text-lg">
        {step === 0 && "الخطوة ١: استلام النص المشفر."}
        {step === 1 && "الخطوة ٢: توليد الـ Keystream لنفس الـ nonce والعداد."}
        {step === 2 && "الخطوة ٣: تطبيق XOR بين الـ Ciphertext والـ Keystream."}
        {step === 3 && "تم فك التشفير! الناتج هو الـ Plaintext."}
      </div>

      {/* Buttons */}
      <div className="mt-6 flex gap-4">
        {step < 3 ? (
          <button
            onClick={() => setStep(step + 1)}
            className="bg-[#00ffff] text-black px-8 py-3 rounded-lg font-bold"
          >
            Next Step
          </button>
        ) : (
          <button
            onClick={() => setStep(0)}
            className="bg-gray-700 text-white px-8 py-3 rounded-lg"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
};

export default DecryptionScene;
