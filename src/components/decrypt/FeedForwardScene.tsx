import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const FeedForwardDecryptScene: React.FC = () => {
  const [stage, setStage] = useState(0); // 0: Final Result, 1: Split, 2: Original

  const originalState = Array.from({ length: 16 }, (_, i) => ({ val: i + 1, id: i }));
  const transformedState = Array.from({ length: 16 }, (_, i) => ({ val: (i + 1) * 2, id: i }));
  const finalState = originalState.map((cell, i) => ({ val: cell.val + transformedState[i].val, id: cell.id }));

  // استرجاع original من final
  const decryptedOriginal = finalState.map((cell, i) => ({ val: cell.val - transformedState[i].val, id: cell.id }));

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-8 bg-[#1a1a2e] rounded-xl min-h-[600px] overflow-hidden">
      <h2 className="text-3xl text-[#00ffff] font-bold mb-8">Feed-Forward Decryption</h2>

      <div className="relative flex items-center justify-center w-full h-[400px]">
        {/* Final State */}
        <AnimatePresence>
          {stage === 0 && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute grid grid-cols-4 gap-3 p-6 bg-[#00ffff]/20 rounded-2xl border-4 border-[#00ffff]"
            >
              {finalState.map((cell, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="w-16 h-16 flex flex-col items-center justify-center bg-[#00ffff]/20 rounded-lg text-white font-mono font-bold text-lg border border-[#00ffff]/50"
                >
                  <span className="text-[10px] text-gray-400 mb-1">
                    {decryptedOriginal[i].val} + {transformedState[i].val}
                  </span>
                  {cell.val}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Split Stage */}
        <AnimatePresence>
          {stage === 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute grid grid-cols-4 gap-3 p-6 rounded-2xl"
            >
              {finalState.map((cell, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 0 }}
                  animate={{ x: [-50, 50] }}
                  transition={{ duration: 1.5 }}
                  className="w-16 h-16 flex flex-col items-center justify-center bg-purple-600/30 rounded-lg text-white font-mono font-bold text-lg border border-purple-400/50"
                >
                  <span className="text-xs">
                    {decryptedOriginal[i].val} + {transformedState[i].val}
                  </span>
                  {cell.val}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Original State */}
        <AnimatePresence>
          {stage === 2 && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute grid grid-cols-4 gap-3 p-6 rounded-2xl"
            >
              {decryptedOriginal.map((cell, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="w-16 h-16 flex items-center justify-center bg-blue-600/40 rounded-lg text-white font-mono font-bold text-lg border border-blue-400/50"
                >
                  {cell.val}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center gap-6">
        <button
          onClick={() => setStage((prev) => (prev === 0 ? 2 : prev - 1))}
          className="px-6 py-3 rounded-full bg-gray-700 text-white hover:bg-gray-600 transition"
        >
          <ArrowLeft size={20} /> Previous
        </button>
        <button
          onClick={() => setStage((prev) => (prev + 1) % 3)}
          className="px-6 py-3 rounded-full bg-[#9945ff] text-white hover:bg-[#8031e6] transition"
        >
          Next <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default FeedForwardDecryptScene;
