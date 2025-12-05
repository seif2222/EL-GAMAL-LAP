import React, { useState } from 'react';
import { KeyPair, EncryptedMessage, LogEntry } from '../types';
import { encryptMessage, decryptMessage } from '../services/cryptoService';

interface EncryptDecryptProps {
  keys: KeyPair | null;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
}

const EncryptDecrypt: React.FC<EncryptDecryptProps> = ({ keys, addLog }) => {
  const [message, setMessage] = useState('');
  const [lastEncrypted, setLastEncrypted] = useState<EncryptedMessage | null>(null);
  const [decryptedText, setDecryptedText] = useState<string>('');
  
  const handleEncrypt = () => {
    if (!keys) {
      addLog({ type: 'error', message: 'No keys generated. Go to KeyGen first.' });
      return;
    }
    if (!message) return;

    try {
      addLog({ type: 'info', message: `Encrypting message: "${message}"` });
      const result = encryptMessage(message, keys);
      setLastEncrypted(result);
      setDecryptedText('');
      addLog({ type: 'success', message: 'Encryption successful', details: `C1: ${result.c1}, C2: ${result.c2}` });
    } catch (e: any) {
      addLog({ type: 'error', message: 'Encryption failed', details: e.message });
    }
  };

  const handleDecrypt = () => {
    if (!keys || !lastEncrypted) return;

    try {
      addLog({ type: 'info', message: 'Decrypting ciphertext pair...' });
      const result = decryptMessage(lastEncrypted, keys);
      
      // Try to convert back to ASCII if possible
      let recoveredText = result.m;
      try {
        // Attempt ASCII conversion (simplistic)
        // If message was a number, this might produce garbage, but that's part of the demo
        if (!/^\d+$/.test(message)) {
            let str = '';
            let n = BigInt(result.m);
            // This assumes 8-bit packing which matches the simple encrypt logic
            // Real PKCS padding is complex for a single file demo
            // We'll just display the numeric value primarily
        }
      } catch (e) {}

      setDecryptedText(result.m);
      addLog({ type: 'success', message: 'Decryption successful', details: `Recovered M: ${result.m}` });
    } catch (e: any) {
      addLog({ type: 'error', message: 'Decryption failed', details: e.message });
    }
  };

  if (!keys) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <h2 className="text-2xl font-bold mb-4">Keys Required</h2>
        <p>Please generate a key pair in the Key Generation tab first.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full p-6 overflow-y-auto">
      {/* Sender Panel */}
      <div className="space-y-6">
        <div className="bg-surface p-6 rounded-lg border border-slate-700 shadow-lg">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <span className="w-2 h-8 bg-blue-500 mr-3 rounded-sm"></span>
            Sender (Alice)
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Message (Integer or String)</label>
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter value (e.g., 12345)"
                className="w-full bg-slate-900 border border-slate-600 rounded p-3 text-white focus:border-blue-500 outline-none font-mono"
              />
            </div>
            
            <button
              onClick={handleEncrypt}
              disabled={!message}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ENCRYPT MESSAGE
            </button>
          </div>
        </div>

        {/* Ciphertext Visual */}
        {lastEncrypted && (
          <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-700 border-dashed animate-fadeIn">
             <h3 className="text-sm font-bold text-slate-400 uppercase mb-3">Transmitted Ciphertext (C1, C2)</h3>
             <div className="flex flex-col gap-2 font-mono text-sm">
                <div className="bg-black/30 p-2 rounded flex justify-between">
                   <span className="text-blue-400">C1 (Ephemeral)</span>
                   <span className="text-slate-200">{lastEncrypted.c1}</span>
                </div>
                <div className="bg-black/30 p-2 rounded flex justify-between">
                   <span className="text-blue-400">C2 (Masked)</span>
                   <span className="text-slate-200">{lastEncrypted.c2}</span>
                </div>
             </div>
             <div className="mt-4 text-xs text-slate-500 text-center">
                Passing through insecure channel...
             </div>
          </div>
        )}
      </div>

      {/* Receiver Panel */}
      <div className="space-y-6">
        <div className="bg-surface p-6 rounded-lg border border-slate-700 shadow-lg">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <span className="w-2 h-8 bg-green-500 mr-3 rounded-sm"></span>
            Receiver (Bob)
          </h2>
          
          <div className="space-y-4">
            <div className="bg-slate-900 p-4 rounded border border-slate-700 min-h-[100px] flex items-center justify-center">
                {!lastEncrypted ? (
                   <span className="text-slate-600 italic">Waiting for transmission...</span>
                ) : !decryptedText ? (
                    <button 
                       onClick={handleDecrypt}
                       className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded text-white font-bold animate-pulse"
                    >
                        DECRYPT PACKET
                    </button>
                ) : (
                    <div className="text-center animate-fadeIn">
                       <span className="text-xs text-green-500 font-bold block mb-1">DECRYPTED MESSAGE</span>
                       <span className="text-2xl font-mono text-white">{decryptedText}</span>
                       <div className="mt-2 text-xs text-slate-500">
                          Formula: m = c2 * (c1^x)^-1 mod p
                       </div>
                    </div>
                )}
            </div>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-lg border border-slate-700 shadow-lg">
           <h3 className="text-lg font-bold text-white mb-2">Technical Details</h3>
           <div className="text-xs font-mono space-y-2 text-slate-400">
              <p>1. Sender generates random K (session key).</p>
              <p>2. Sender computes Shared Secret: S = Y^K mod P.</p>
              <p>3. Receiver recovers S using private key X: S = C1^X mod P.</p>
              <p>4. Receiver multiplies C2 by modular inverse of S.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default EncryptDecrypt;