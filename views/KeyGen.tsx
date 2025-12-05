import React, { useState } from 'react';
import { KeyPair, LogEntry } from '../types';
import { generateKeys } from '../services/cryptoService';

interface KeyGenProps {
  setKeys: (keys: KeyPair) => void;
  addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
}

const KeyGen: React.FC<KeyGenProps> = ({ setKeys, addLog }) => {
  const [loading, setLoading] = useState(false);
  const [bitSize, setBitSize] = useState(16);
  const [generated, setGenerated] = useState<KeyPair | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    addLog({ type: 'info', message: `Initializing key generation sequence (${bitSize}-bit)...` });
    
    try {
      const keys = await generateKeys(bitSize);
      setGenerated(keys);
      setKeys(keys);
      addLog({ 
        type: 'success', 
        message: 'Key pair generated successfully.', 
        details: `Public (P, G, Y): (${keys.p}, ${keys.g}, ${keys.y})\nPrivate X: ${keys.x}` 
      });
    } catch (e: any) {
      addLog({ type: 'error', message: 'Key generation failed', details: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full p-6 overflow-y-auto">
      <div className="space-y-6">
        <div className="bg-surface p-6 rounded-lg border border-slate-700 shadow-lg">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <span className="w-2 h-8 bg-primary mr-3 rounded-sm"></span>
            Configuration
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Prime Size (Bits)</label>
              <div className="grid grid-cols-3 gap-3">
                {[16, 64, 256].map(size => (
                  <button
                    key={size}
                    onClick={() => setBitSize(size)}
                    className={`py-2 px-4 rounded border font-mono text-sm transition-all ${
                      bitSize === size 
                        ? 'bg-primary/20 border-primary text-primary' 
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    {size}-bit
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-2">
                * larger sizes are slower in JS-only demo mode. 256-bit+ recommended for backend benchmark.
              </p>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`w-full py-4 mt-6 rounded font-bold text-white uppercase tracking-wider shadow-lg transition-all ${
                loading 
                  ? 'bg-slate-700 cursor-not-allowed' 
                  : 'bg-primary hover:bg-primaryHover shadow-red-900/20'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Calculating...
                </span>
              ) : 'Generate Key Pair'}
            </button>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-lg border border-slate-700 shadow-lg relative overflow-hidden">
          <h2 className="text-lg font-bold text-white mb-4">Math Logic</h2>
          <div className="space-y-3 font-mono text-sm text-slate-300">
             <div className="flex justify-between border-b border-slate-700 pb-2">
               <span>1. Select Prime P</span>
               <span className="text-blue-400">Random Safe Prime</span>
             </div>
             <div className="flex justify-between border-b border-slate-700 pb-2">
               <span>2. Select Generator G</span>
               <span className="text-blue-400">Primitive Root mod P</span>
             </div>
             <div className="flex justify-between border-b border-slate-700 pb-2">
               <span>3. Choose Private Key X</span>
               <span className="text-red-400">1 &lt; X &lt; P-1</span>
             </div>
             <div className="flex justify-between">
               <span>4. Compute Public Y</span>
               <span className="text-green-400">Y = G<sup>X</sup> mod P</span>
             </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-6 rounded-lg border border-slate-700 shadow-inner flex flex-col">
        <h2 className="text-xl font-bold text-white mb-6">Generated Keys</h2>
        
        {!generated ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800 rounded-lg">
            <svg className="w-16 h-16 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11.536 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
            <p>No active keys found.</p>
          </div>
        ) : (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-surface/50 p-4 rounded border border-slate-700">
              <span className="text-xs uppercase text-green-500 font-bold tracking-wider mb-2 block">Public Key (Shareable)</span>
              <div className="grid gap-4">
                <div>
                  <label className="text-slate-500 text-xs">Modulus (P)</label>
                  <div className="font-mono text-blue-300 break-all">{generated.p}</div>
                </div>
                <div>
                  <label className="text-slate-500 text-xs">Generator (G)</label>
                  <div className="font-mono text-blue-300">{generated.g}</div>
                </div>
                <div>
                  <label className="text-slate-500 text-xs">Public Y</label>
                  <div className="font-mono text-green-300 break-all bg-green-900/20 p-2 rounded">{generated.y}</div>
                </div>
              </div>
            </div>

            <div className="bg-red-900/10 p-4 rounded border border-red-900/30">
              <span className="text-xs uppercase text-red-500 font-bold tracking-wider mb-2 block flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                Private Key (Keep Secret)
              </span>
              <div>
                <label className="text-slate-500 text-xs">Secret X</label>
                <div className="font-mono text-red-300 break-all blur-sm hover:blur-none transition-all cursor-pointer select-all p-2 bg-red-900/10 rounded">{generated.x}</div>
                <p className="text-[10px] text-red-400 mt-1">* Hover to reveal</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default KeyGen;