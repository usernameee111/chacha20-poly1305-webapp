import React, { useState } from 'react';
// استدعاء جميع مشاهد فك التشفير
import GlossaryScene from '../components/decrypt/GlossaryScene';
import DecryptStateMatrixScene from '../components/decrypt/DecryptStateMatrixScene';
import BitViewScene from '../components/decrypt/BitViewScene';
import QuarterRoundScene from '../components/decrypt/QuarterRoundScene';
import DecryptRound from '../components/decrypt/DecryptRound';
import FeedForwardScene from '../components/decrypt/FeedForwardScene';
import KeystreamScene from '../components/decrypt/KeystreamScene';
import XorCipherScene from '../components/decrypt/XorCipherScence';
import PolyKeyScene from '../components/decrypt/PolyKeyScence';
import PolyDataScene from '../components/decrypt/PolyDataScence';
import PolyComputationScene from '../components/decrypt/PolyComputationScene';
import FinalMessageScene from '../components/decrypt/FinalMessageScene'; // الرسالة النهائية المشفرة
import ReceiverVerificationScene from '../components/decrypt/ReceiverVerificationScene'; // تحقق المستقبل وفك التشفير
import SecuritySummaryScene from '../components/decrypt/SecuritySummaryScene'; // ملخص الأمان

const DecryptionPage: React.FC = () => {
  const [currentScene, setCurrentScene] = useState(1);
  const TOTAL_SCENES = 14;

  return (
    <div className="container mx-auto py-12 px-4 min-h-screen">
      
      {/* Header */}
      <div className="mb-8 text-center">
        <br/><br/>
        <h1 className="text-4xl font-bold text-[#00ffff] mb-2">ChaCha20-Poly1305 Decryption</h1>
        
        {/* Navigation Bubbles */}
        <div className="flex justify-center gap-1.5 mt-6 flex-wrap max-w-5xl mx-auto">
          {Array.from({ length: TOTAL_SCENES }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setCurrentScene(num)}
              className={`w-8 h-8 md:w-10 md:h-10 rounded-full font-bold border-2 transition-all text-xs md:text-sm ${
                currentScene === num 
                  ? 'bg-[#9945ff] border-[#9945ff] text-white scale-110 shadow-[0_0_10px_#9945ff]' 
                  : 'bg-transparent border-gray-600 text-gray-400 hover:border-white hover:text-white'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
        
        {/* Scene Title */}
        <div className="mt-6 h-8">
          <p className="text-[#00ffff] font-mono inline-block border-b border-[#00ffff]/30 pb-1 text-sm md:text-base">
            {currentScene === 1 && "Scene 1: The Glossary (Inputs)"}
            {currentScene === 2 && "Scene 2: The State Matrix"}
            {currentScene === 3 && "Scene 3: The Bits"}
            {currentScene === 4 && "Scene 4: The Quarter Round"}
            {currentScene === 5 && "Scene 5: 20 Rounds"}
            {currentScene === 6 && "Scene 6: Feed-Forward"}
            {currentScene === 7 && "Scene 7: Keystream"}
            {currentScene === 8 && "Scene 8: XOR Decryption"}
            {currentScene === 9 && "Scene 9: Poly1305 Key Regeneration"}
            {currentScene === 10 && "Scene 10: Prepare Received Data"}
            {currentScene === 11 && "Scene 11: Poly1305 Verification"}
            {currentScene === 12 && "Scene 12: Final Message Reconstruction"}
            {currentScene === 13 && "Scene 13: Receiver Verify & Decrypt"}
            {currentScene === 14 && "Scene 14: Security Summary"}
          </p>
        </div>
      </div>

      {/* Display Area */}
      <div className="max-w-6xl mx-auto border border-white/10 rounded-2xl p-4 bg-black/20 min-h-[650px] shadow-2xl relative overflow-hidden backdrop-blur-sm">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#9945ff]/5 to-transparent pointer-events-none"></div>
        
        <div className="relative z-10">
          {currentScene === 1 && <GlossaryScene />}
          {currentScene === 2 && <DecryptStateMatrixScene />}
          {currentScene === 3 && <BitViewScene />}
          {currentScene === 4 && <QuarterRoundScene />}
          {currentScene === 5 && <DecryptRound/>}
          {currentScene === 6 && <FeedForwardScene/>}
          {currentScene === 7 && <KeystreamScene />}
          {currentScene === 8 && <XorCipherScene />} {/* هنا XOR Decryption */}
          {currentScene === 9 && <PolyKeyScene />}
          {currentScene === 10 && <PolyDataScene />}
          {currentScene === 11 && <PolyComputationScene />}
          {currentScene === 12 && <FinalMessageScene />} {/* إعادة بناء الرسالة */}
          {currentScene === 13 && <ReceiverVerificationScene />} {/* التحقق وفك التشفير */}
          {currentScene === 14 && <SecuritySummaryScene />} {/* ملخص الأمان */}
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between mt-8 max-w-6xl mx-auto px-2 pb-10">
        <button 
          onClick={() => setCurrentScene(p => Math.max(1, p - 1))}
          disabled={currentScene === 1}
          className="px-6 py-3 rounded-lg bg-gray-800 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-700 transition-all active:scale-95 border border-white/10"
        >
          &larr; Previous Scene
        </button>
        
        {currentScene < TOTAL_SCENES && (
          <button 
            onClick={() => setCurrentScene(p => Math.min(TOTAL_SCENES, p + 1))}
            className="px-6 py-3 rounded-lg font-bold transition-all shadow-[0_0_20px_rgba(0,255,255,0.3)] bg-gradient-to-r from-[#00ffff] to-[#00cccc] text-black hover:scale-105"
          >
            Next Scene &rarr;
          </button>
        )}
      </div>
    </div>
  );
};

export default DecryptionPage;
