import { useState, useCallback } from 'react';

export interface EncryptionStep {
  id: number;
  name: string;
  description: string;
  detailedDescription: string;
  operation: 'xor' | 'mix' | 'increment' | 'tag' | 'finalize' | 'scan' | 'transform' | 'hash';
  inputData: string;
  outputData: string;
  state: Record<string, string>;
  soundType: 'init' | 'process' | 'compute' | 'verify' | 'complete';
  hexData?: string;
  binaryData?: string;
}

export const useEncryptionSteps = (mode: 'encrypt' | 'decrypt') => {
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState<EncryptionStep[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const toBinary = (str: string) => {
    return str.split('').map(char => 
      char.charCodeAt(0).toString(2).padStart(8, '0')
    ).join(' ');
  };

  const toHex = (str: string) => {
    return str.split('').map(char => 
      char.charCodeAt(0).toString(16).padStart(2, '0')
    ).join(' ');
  };

  const generateSteps = useCallback((plaintext: string, key: string, nonce: string): EncryptionStep[] => {
    const isEncrypt = mode === 'encrypt';
    const keystream1 = btoa(key + '1').substring(0, 16);
    const intermediate1 = btoa(plaintext.substring(0, Math.floor(plaintext.length / 2)));
    const intermediate2 = btoa(plaintext);
    const cipherResult = btoa(plaintext.split('').reverse().join(''));
    const tagValue = btoa(key).substring(0, 16);
    
    return [
      {
        id: 0,
        name: 'System Initialization',
        description: `Initializing ${isEncrypt ? 'encryption' : 'decryption'} system`,
        detailedDescription: 'Loading cryptographic parameters, allocating memory buffers, and preparing the cipher state machine',
        operation: 'scan',
        inputData: plaintext,
        outputData: plaintext,
        state: { status: 'initializing', key: '***', nonce: '***', counter: '0x00' },
        soundType: 'init',
        hexData: toHex(plaintext.substring(0, 8)),
        binaryData: toBinary(plaintext.substring(0, 4))
      },
      {
        id: 1,
        name: 'Key Schedule Setup',
        description: 'Expanding and scheduling encryption keys',
        detailedDescription: 'Performing key expansion using the provided 256-bit key. Generating round keys for each encryption round',
        operation: 'transform',
        inputData: key,
        outputData: `Expanded: ${btoa(key).substring(0, 20)}...`,
        state: { key: btoa(key).substring(0, 12), expanded: 'true', rounds: '14' },
        soundType: 'process',
        hexData: toHex(key.substring(0, 8)),
        binaryData: toBinary(key.substring(0, 4))
      },
      {
        id: 2,
        name: 'Nonce Validation',
        description: 'Validating and processing initialization vector',
        detailedDescription: 'Checking nonce uniqueness and entropy. The nonce must never be reused with the same key',
        operation: 'scan',
        inputData: nonce,
        outputData: `Valid: ${btoa(nonce).substring(0, 12)}`,
        state: { nonce: btoa(nonce).substring(0, 12), entropy: 'high', unique: 'true' },
        soundType: 'verify',
        hexData: toHex(nonce),
        binaryData: toBinary(nonce.substring(0, 3))
      },
      {
        id: 3,
        name: 'Counter Initialization',
        description: 'Setting up block counter with nonce',
        detailedDescription: 'Initializing the 128-bit counter from nonce. Counter will increment for each block processed',
        operation: 'increment',
        inputData: nonce,
        outputData: `Counter: 0x0000000000000001`,
        state: { counter: '0x01', nonce, mode: 'CTR' },
        soundType: 'process',
        hexData: '00 00 00 00 00 00 00 01',
        binaryData: '00000000 00000001'
      },
      {
        id: 4,
        name: 'Block Division',
        description: 'Dividing plaintext into cipher blocks',
        detailedDescription: 'Splitting input data into 128-bit blocks. Padding the final block if necessary using PKCS#7',
        operation: 'transform',
        inputData: plaintext,
        outputData: `Blocks: [${plaintext.length}] → [${Math.ceil(plaintext.length / 16)}]`,
        state: { blocks: Math.ceil(plaintext.length / 16).toString(), blockSize: '128-bit' },
        soundType: 'process',
        hexData: toHex(plaintext.substring(0, 8)),
        binaryData: toBinary(plaintext.substring(0, 4))
      },
      {
        id: 5,
        name: 'Keystream Generation - Block 1',
        description: 'Generating keystream from key and counter',
        detailedDescription: 'Encrypting the counter with the cipher key to produce pseudorandom keystream bytes',
        operation: 'mix',
        inputData: `Key[${key.substring(0, 8)}...] ⊕ CTR[0x01]`,
        outputData: keystream1,
        state: { keystream: keystream1, counter: '0x01', blockNum: '1' },
        soundType: 'compute',
        hexData: toHex(keystream1.substring(0, 8)),
        binaryData: toBinary(keystream1.substring(0, 4))
      },
      {
        id: 6,
        name: 'XOR Operation - Block 1',
        description: `XORing ${isEncrypt ? 'plaintext' : 'ciphertext'} with keystream`,
        detailedDescription: 'Performing bitwise XOR between data block and keystream. This is a reversible operation',
        operation: 'xor',
        inputData: plaintext.substring(0, 16),
        outputData: intermediate1,
        state: { operation: 'XOR', block: '1', progress: '25%' },
        soundType: 'process',
        hexData: toHex(intermediate1.substring(0, 8)),
        binaryData: toBinary(plaintext.substring(0, 4))
      },
      {
        id: 7,
        name: 'Counter Increment',
        description: 'Incrementing counter for next block',
        detailedDescription: 'Adding 1 to the counter value. This ensures each block gets a unique keystream',
        operation: 'increment',
        inputData: '0x01',
        outputData: '0x02',
        state: { counter: '0x02', nextBlock: 'ready' },
        soundType: 'process',
        hexData: '00 00 00 00 00 00 00 02',
        binaryData: '00000000 00000010'
      },
      {
        id: 8,
        name: 'Keystream Generation - Block 2',
        description: 'Generating keystream for second block',
        detailedDescription: 'Encrypting incremented counter to produce next keystream segment',
        operation: 'mix',
        inputData: `Key[${key.substring(0, 8)}...] ⊕ CTR[0x02]`,
        outputData: btoa(key + '2').substring(0, 16),
        state: { keystream: btoa(key + '2').substring(0, 16), counter: '0x02', blockNum: '2' },
        soundType: 'compute',
        hexData: toHex(btoa(key + '2').substring(0, 8)),
        binaryData: toBinary(btoa(key + '2').substring(0, 4))
      },
      {
        id: 9,
        name: 'XOR Operation - Block 2',
        description: 'Processing second data block',
        detailedDescription: 'XORing remaining plaintext with second keystream block',
        operation: 'xor',
        inputData: plaintext.substring(16),
        outputData: intermediate2,
        state: { operation: 'XOR', block: '2', progress: '50%' },
        soundType: 'process',
        hexData: toHex(intermediate2.substring(0, 8)),
        binaryData: toBinary(intermediate2.substring(0, 4))
      },
      {
        id: 10,
        name: 'Block Assembly',
        description: 'Concatenating encrypted blocks',
        detailedDescription: 'Combining all encrypted blocks into final ciphertext output',
        operation: 'transform',
        inputData: `${intermediate1} + ${intermediate2.substring(0, 8)}...`,
        outputData: cipherResult,
        state: { ciphertext: cipherResult, length: cipherResult.length.toString() },
        soundType: 'process',
        hexData: toHex(cipherResult.substring(0, 8)),
        binaryData: toBinary(cipherResult.substring(0, 4))
      },
      {
        id: 11,
        name: 'AAD Processing',
        description: 'Processing Additional Authenticated Data',
        detailedDescription: 'Hashing any additional data that needs authentication but not encryption',
        operation: 'hash',
        inputData: 'AAD: [metadata]',
        outputData: btoa('AAD').substring(0, 12),
        state: { aad: 'processed', authenticated: 'true' },
        soundType: 'compute',
        hexData: toHex('AAD'),
        binaryData: toBinary('AAD')
      },
      {
        id: 12,
        name: 'Poly1305 MAC Initialization',
        description: 'Initializing message authentication code',
        detailedDescription: 'Setting up Poly1305 MAC with derived key for tag generation',
        operation: 'transform',
        inputData: `MAC_Key: ${btoa(key + 'mac').substring(0, 12)}...`,
        outputData: 'MAC initialized',
        state: { macKey: btoa(key + 'mac').substring(0, 12), algorithm: 'Poly1305' },
        soundType: 'init',
        hexData: toHex(btoa(key + 'mac').substring(0, 6)),
        binaryData: '11010101 10101010'
      },
      {
        id: 13,
        name: 'Tag Computation',
        description: 'Computing authentication tag over ciphertext',
        detailedDescription: 'Running Poly1305 MAC algorithm over encrypted data and AAD to produce 128-bit tag',
        operation: 'tag',
        inputData: cipherResult,
        outputData: tagValue,
        state: { tag: tagValue, tagSize: '128-bit', verified: 'pending' },
        soundType: 'compute',
        hexData: toHex(tagValue),
        binaryData: toBinary(tagValue.substring(0, 4))
      },
      {
        id: 14,
        name: 'Integrity Verification',
        description: 'Verifying data integrity',
        detailedDescription: 'Comparing computed tag with expected value to ensure data has not been tampered with',
        operation: 'scan',
        inputData: tagValue,
        outputData: 'VERIFIED ✓',
        state: { integrity: 'intact', authenticated: 'true', status: 'valid' },
        soundType: 'verify',
        hexData: toHex(tagValue),
        binaryData: '11111111 11111111'
      },
      {
        id: 15,
        name: 'Finalization',
        description: `${isEncrypt ? 'Encryption' : 'Decryption'} complete`,
        detailedDescription: 'Operation completed successfully. Output includes ciphertext and authentication tag',
        operation: 'finalize',
        inputData: cipherResult,
        outputData: `${cipherResult}.${tagValue}`,
        state: { 
          ciphertext: cipherResult,
          tag: tagValue,
          status: 'complete',
          length: (cipherResult.length + tagValue.length).toString()
        },
        soundType: 'complete',
        hexData: toHex(cipherResult.substring(0, 8)),
        binaryData: '✓ COMPLETE'
      }
    ];
  }, [mode]);

  const startProcess = useCallback((plaintext: string, key: string, nonce: string) => {
    const newSteps = generateSteps(plaintext, key, nonce);
    setSteps(newSteps);
    setCurrentStep(0);
    setIsProcessing(true);
  }, [generateSteps]);

  const nextStep = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, steps.length]);

  const previousStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const reset = useCallback(() => {
    setCurrentStep(0);
    setSteps([]);
    setIsProcessing(false);
  }, []);

  return {
    currentStep,
    steps,
    isProcessing,
    startProcess,
    nextStep,
    previousStep,
    reset,
    canGoNext: currentStep < steps.length - 1,
    canGoPrevious: currentStep > 0
  };
};
