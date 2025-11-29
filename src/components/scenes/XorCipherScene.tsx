import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, RefreshCcw, Zap } from 'lucide-react';

const XorCipherScene: React.FC = () => {
  // بيانات تجريبية (رسالة بسيطة)
  const plaintextChars = "HELLO";
  const plaintextBytes = [72, 69, 76, 76, 79]; // ASCII values
  const keystreamBytes = [0x12, 0xA5, 0x33, 0x7F, 0x09]; // Random Keystream
  
  const [currentIndex, setCurrentIndex] = useState(-1); // -1 means not started
  const [isPlaying, setIsPlaying] = useState(false);

  // دالة تحويل للباينري (8 بت)
  const toBin = (n: number) => n.toString(2).padStart(8, '0');
  const toHex = (n: number) => '0x' + n.toString(16).toUpperCase().padStart(2, '0');

  // التحكم في التشغيل التلقائي
  useEffect(() => {
    let interval: any;
    if (isPlaying && currentIndex < plaintextBytes.length - 1) {
      interval = setInterval(() => {
        setCurrentIndex(prev => prev + 1);
      }, 2000); // سرعة متوسطة عشان يلحق يشوف الـ Flash
    } else if (currentIndex >= plaintextBytes.length - 1) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentIndex]);

  const handleStep = () => {
    if (currentIndex < plaintextBytes.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleReset = () => {
    setCurrentIndex(-1);
    setIsPlaying(false);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto py-6 bg-[#1a1a2e] rounded-xl relative min-h-[600px]">
      
      <h2 className="text-3xl text-[#00ffff] font-bold mb-2">Final Step: XOR Encryption</h2>
      <p className="text-gray-400 mb-8 dir-rtl">دمج الرسالة مع الشريط السري عشان نطلع النص المشفر.</p>

      {/* منطقة العمليات (The Assembly Line) */}
      <div className="w-full px-4 md:px-12 flex flex-col gap-6">

        {/* 1. Plaintext Row */}
        <div className="flex items-center gap-4">
            <div className="w-24 text-right text-green-400 font-bold text-sm">PLAINTEXT</div>
            <div className="flex gap-2">
                {plaintextBytes.map((byte, i) => (
                    <motion.div
                        key={i}
                        className={`w-14 h-16 rounded border flex flex-col items-center justify-center bg-green-900/20 border-green-500/50 relative
                            ${i === currentIndex ? 'ring-2 ring-yellow-400 scale-110 z-10' : 'opacity-50'}
                        `}
                    >
                        <span className="text-xl font-bold text-white">{plaintextChars[i]}</span>
                        <span className="text-[10px] text-green-300 font-mono">{toHex(byte)}</span>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* منطقة التفاعل XOR Icon */}
        <div className="h-12 relative flex items-center pl-32">
             <AnimatePresence>
                {currentIndex >= 0 && (
                    <motion.div
                        key={currentIndex}
                        initial={{ x: currentIndex * 64, opacity: 0, scale: 0 }} // 64px corresponds to gap+width approx
                        animate={{ x: currentIndex * 64, opacity: 1, scale: 1.5 }}
                        exit={{ opacity: 0 }}
                        className="absolute left-36 text-yellow-400"
                    >
                        <Zap fill="currentColor" size={32} />
                    </motion.div>
                )}
             </AnimatePresence>
        </div>

        {/* 2. Keystream Row */}
        <div className="flex items-center gap-4">
            <div className="w-24 text-right text-blue-400 font-bold text-sm">KEYSTREAM</div>
            <div className="flex gap-2">
                {keystreamBytes.map((byte, i) => (
                    <motion.div
                        key={i}
                        // تأثير "مخطط" بسيط باستخدام CSS
                        className={`w-14 h-16 rounded border flex flex-col items-center justify-center bg-[#00ffff]/10 border-[#00ffff]/50
                            ${i === currentIndex ? 'ring-2 ring-yellow-400 scale-110 z-10 bg-[#00ffff]/30' : 'opacity-50'}
                        `}
                        style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(0,255,255,0.1) 5px, rgba(0,255,255,0.1) 10px)' }}
                    >
                        <span className="text-lg font-mono text-[#00ffff] font-bold">{toHex(byte)}</span>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* سهم النتيجة */}
        <div className="h-8 relative flex items-center pl-32 justify-start">
             <div 
                className="transition-all duration-300"
                style={{ transform: `translateX(${currentIndex * 64 + 16}px)` }}
             >
                {currentIndex >= 0 && <div className="w-1 h-8 bg-purple-500/50"></div>}
             </div>
        </div>

        {/* 3. Ciphertext Row */}
        <div className="flex items-center gap-4">
            <div className="w-24 text-right text-purple-400 font-bold text-sm">CIPHERTEXT</div>
            <div className="flex gap-2">
                {plaintextBytes.map((byte, i) => {
                    const cipherByte = byte ^ keystreamBytes[i];
                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ 
                                opacity: i <= currentIndex ? 1 : 0.1, 
                                y: i <= currentIndex ? 0 : -20,
                                backgroundColor: i === currentIndex ? 'rgba(147, 51, 234, 0.4)' : 'rgba(147, 51, 234, 0.1)'
                            }}
                            className="w-14 h-16 rounded border border-purple-500 flex flex-col items-center justify-center"
                        >
                            <span className="text-lg font-mono text-purple-200 font-bold">{toHex(cipherByte)}</span>
                        </motion.div>
                    );
                })}
            </div>
        </div>

      </div>

      {/* لوحة التفاصيل التعليمية (Binary View) */}
      <AnimatePresence mode='wait'>
        {currentIndex >= 0 && (
            <motion.div 
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-8 bg-black/40 p-6 rounded-xl border border-white/10 flex flex-col items-center"
            >
                <h3 className="text-gray-400 text-sm mb-4 font-mono">BINARY OPERATION (BYTE {currentIndex})</h3>
                <div className="font-mono text-lg md:text-xl tracking-widest grid grid-cols-[100px_1fr] gap-y-2">
                    <span className="text-green-400 text-right pr-4">PLAIN:</span> 
                    <span className="text-green-400">{toBin(plaintextBytes[currentIndex])}</span>
                    
                    <span className="text-blue-400 text-right pr-4">KEY:</span>
                    <span className="text-blue-400">{toBin(keystreamBytes[currentIndex])} <span className="text-xs ml-2 text-gray-500">(XOR)</span></span>
                    
                    <div className="col-span-2 h-px bg-white/20 my-1"></div>
                    
                    <span className="text-purple-400 text-right pr-4">RESULT:</span>
                    <span className="text-purple-400 font-bold">{toBin(plaintextBytes[currentIndex] ^ keystreamBytes[currentIndex])}</span>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* أزرار التحكم */}
      <div className="mt-8 flex gap-4">
        <button onClick={handleReset} className="p-3 rounded-full bg-gray-700 text-white hover:bg-gray-600">
            <RefreshCcw size={20} />
        </button>
        
        <button 
            onClick={() => setIsPlaying(!isPlaying)} 
            disabled={currentIndex >= plaintextBytes.length - 1}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#00ffff] text-black font-bold hover:bg-[#00e0e0] disabled:opacity-50"
        >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            {isPlaying ? 'Pause' : 'Auto Play'}
        </button>

        <button 
            onClick={handleStep}
            disabled={currentIndex >= plaintextBytes.length - 1 || isPlaying}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#9945ff] text-white font-bold hover:bg-[#8031e6] disabled:opacity-50"
        >
             Step <SkipForward size={20} />
        </button>
      </div>

    </div>
  );
};

export default XorCipherScene;