import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Server, ShieldCheck, XCircle } from 'lucide-react';

const DecryptionScene: React.FC = () => {
  const [stage, setStage] = useState(0);

  const handleNext = () => setStage(prev => Math.min(prev + 1, 4));
  const handleReset = () => setStage(0);

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl min-h-[600px] overflow-hidden">
      <h2 className="text-3xl text-[#00ffff] font-bold mb-4">Decryption & Verification</h2>

      {/* Ciphertext Block */}
      <motion.div
        className="w-64 h-24 bg-purple-700 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-8"
        animate={{ scale: stage >= 1 ? 1.05 : 1 }}
      >
        {stage === 0 ? "Ciphertext" : "Processing..."}
      </motion.div>

      {/* Machine (ChaCha20) */}
      <motion.div
        className="w-64 h-64 bg-gray-800 rounded-3xl border-4 border-gray-600 flex items-center justify-center mb-8 relative"
        animate={{ rotate: stage >= 1 ? [0, 5, -5, 0] : 0 }}
      >
        <span className="text-white font-bold text-xl">ChaCha20 Decryptor</span>
      </motion.div>

      {/* Output (Decrypted Message) */}
      <AnimatePresence>
        {stage >= 2 && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-64 h-24 bg-green-700 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4"
          >
            Decrypted Message
          </motion.div>
        )}
      </AnimatePresence>

      {/* Verification */}
      {stage >= 3 && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-2"
        >
          <ShieldCheck className="text-green-400" size={32} />
          <span className="text-white font-bold text-lg">Auth Tag Verified!</span>
        </motion.div>
      )}

      {/* Controls */}
      <div className="mt-8 flex gap-4">
        {stage < 4 ? (
          <button
            onClick={handleNext}
            className="px-8 py-3 rounded-full bg-[#00ffff] text-black font-bold hover:bg-[#00e0e0]"
          >
            Next Step
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="px-8 py-3 rounded-full bg-gray-700 text-white font-bold hover:bg-gray-600"
          >
            Restart
          </button>
        )}
      </div>
    </div>
  );
};

export default DecryptionScene;
