import React, { useState } from 'react';

const Tutorial: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'basics' | 'math' | 'refs'>('basics');

  return (
    <div className="p-8 h-full overflow-y-auto max-w-6xl mx-auto">
      <div className="flex gap-4 mb-8 border-b border-slate-700 pb-1">
        <button 
           onClick={() => setActiveTab('basics')}
           className={`px-4 py-2 font-bold transition-colors ${activeTab === 'basics' ? 'text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-white'}`}
        >
          Algorithm Basics
        </button>
        <button 
           onClick={() => setActiveTab('math')}
           className={`px-4 py-2 font-bold transition-colors ${activeTab === 'math' ? 'text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-white'}`}
        >
          Mathematical Detail
        </button>
        <button 
           onClick={() => setActiveTab('refs')}
           className={`px-4 py-2 font-bold transition-colors ${activeTab === 'refs' ? 'text-primary border-b-2 border-primary' : 'text-slate-400 hover:text-white'}`}
        >
          References & History
        </button>
      </div>

      {activeTab === 'basics' && (
        <div className="space-y-8 animate-fadeIn">
          <section className="bg-surface p-6 rounded-lg border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-4">What is El-Gamal?</h2>
            <p className="text-slate-300 leading-relaxed">
              The El-Gamal encryption system is an asymmetric key encryption algorithm for public-key cryptography. 
              It is based on the <strong>Diffie–Hellman key exchange</strong>. It was described by Taher Elgamal in 1985.
              <br/><br/>
              Its security depends on the difficulty of computing discrete logarithms in a finite cyclic group.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-slate-900 p-5 rounded border border-slate-700">
                <div className="text-primary font-bold mb-2">1. Key Generation</div>
                <p className="text-sm text-slate-400">Alice generates a large prime <span className="font-mono text-white">P</span> and a generator <span className="font-mono text-white">G</span>. She chooses a secret <span className="font-mono text-red-400">X</span> and calculates public <span className="font-mono text-green-400">Y = G^X mod P</span>.</p>
             </div>
             <div className="bg-slate-900 p-5 rounded border border-slate-700">
                <div className="text-blue-500 font-bold mb-2">2. Encryption</div>
                <p className="text-sm text-slate-400">Bob chooses a random <span className="font-mono text-white">k</span>. He sends two values: <span className="font-mono text-blue-300">C1 = G^k</span> (hint for Alice) and <span className="font-mono text-blue-300">C2 = M * Y^k</span> (masked message).</p>
             </div>
             <div className="bg-slate-900 p-5 rounded border border-slate-700">
                <div className="text-green-500 font-bold mb-2">3. Decryption</div>
                <p className="text-sm text-slate-400">Alice uses her secret <span className="font-mono text-red-400">X</span> to compute the shared secret from <span className="font-mono text-blue-300">C1</span> and removes the mask from <span className="font-mono text-blue-300">C2</span>.</p>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'math' && (
        <div className="space-y-8 animate-fadeIn">
          <section className="bg-surface p-6 rounded-lg border border-slate-700">
             <h3 className="text-xl font-bold text-white mb-4">The Mathematics</h3>
             
             <div className="space-y-6">
                <div className="bg-black/30 p-4 rounded border-l-4 border-red-500">
                   <h4 className="font-mono text-red-400 font-bold mb-2">Private Key</h4>
                   <p className="text-slate-300">Let <span className="font-serif italic">x</span> be an integer such that <span className="font-mono">1 &lt; x &lt; p-1</span>.</p>
                </div>

                <div className="bg-black/30 p-4 rounded border-l-4 border-green-500">
                   <h4 className="font-mono text-green-400 font-bold mb-2">Public Key</h4>
                   <p className="text-slate-300 mb-2">Calculated as:</p>
                   <div className="text-2xl font-mono text-center py-4 bg-slate-900 rounded">
                      Y = G<sup>x</sup> mod P
                   </div>
                </div>

                <div className="bg-black/30 p-4 rounded border-l-4 border-blue-500">
                   <h4 className="font-mono text-blue-400 font-bold mb-2">Encryption Formula</h4>
                   <p className="text-slate-300 mb-2">To encrypt message <span className="font-serif italic">M</span> with random <span className="font-serif italic">k</span>:</p>
                   <div className="text-xl font-mono text-center py-4 bg-slate-900 rounded space-y-2">
                      <div>C<sub>1</sub> = G<sup>k</sup> mod P</div>
                      <div>C<sub>2</sub> = (M · Y<sup>k</sup>) mod P</div>
                   </div>
                </div>

                <div className="bg-black/30 p-4 rounded border-l-4 border-purple-500">
                   <h4 className="font-mono text-purple-400 font-bold mb-2">Decryption Formula</h4>
                   <p className="text-slate-300 mb-2">Alice recovers <span className="font-serif italic">M</span>:</p>
                   <div className="text-xl font-mono text-center py-4 bg-slate-900 rounded">
                      M = (C<sub>2</sub> · (C<sub>1</sub><sup>x</sup>)<sup>-1</sup>) mod P
                   </div>
                   <p className="text-xs text-slate-500 mt-2 text-center">
                     Where (C<sub>1</sub><sup>x</sup>)<sup>-1</sup> is the modular multiplicative inverse of the shared secret S.
                   </p>
                </div>
             </div>
          </section>
        </div>
      )}

      {activeTab === 'refs' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-surface p-6 rounded-lg border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-4">References</h3>
            <ul className="space-y-4 text-slate-300 list-disc pl-5">
              <li>
                <span className="font-bold text-white">T. ElGamal (1985)</span>
                <br/>"A Public-Key Cryptosystem and a Signature Scheme Based on Discrete Logarithms", IEEE Transactions on Information Theory.
              </li>
              <li>
                <span className="font-bold text-white">Menezes, Oorschot, Vanstone</span>
                <br/>"Handbook of Applied Cryptography", Chapter 8.
              </li>
              <li>
                <span className="font-bold text-white">Paar & Pelzl</span>
                <br/>"Understanding Cryptography", Springer.
              </li>
              <li>
                <span className="font-bold text-white">NIST SP 800-56A</span>
                <br/>Recommendation for Pair-Wise Key Establishment Schemes Using Discrete Logarithm Cryptography.
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tutorial;
