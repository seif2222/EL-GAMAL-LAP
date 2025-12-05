import React from 'react';

const Comparison: React.FC = () => {
  return (
    <div className="p-6 h-full overflow-y-auto">
      <h2 className="text-2xl font-bold text-white mb-6">Algorithm Comparison</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-surface p-6 rounded-lg border border-slate-700 shadow-lg">
          <h3 className="text-lg font-bold text-white mb-4">El-Gamal vs RSA</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-300">
              <thead className="text-xs text-slate-400 uppercase bg-slate-900">
                <tr>
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3 text-primary">El-Gamal</th>
                  <th className="px-4 py-3 text-blue-400">RSA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                <tr className="bg-slate-800/50">
                  <td className="px-4 py-3 font-medium">Hard Problem</td>
                  <td className="px-4 py-3">Discrete Logarithm (DLP)</td>
                  <td className="px-4 py-3">Integer Factorization</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Ciphertext Size</td>
                  <td className="px-4 py-3">2x Message Size (C1, C2)</td>
                  <td className="px-4 py-3">~1x Message Size</td>
                </tr>
                <tr className="bg-slate-800/50">
                  <td className="px-4 py-3 font-medium">Encryption Speed</td>
                  <td className="px-4 py-3">Slower (2 exponentiations)</td>
                  <td className="px-4 py-3">Faster (small exponent e)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Randomness</td>
                  <td className="px-4 py-3">Probabilistic (Random k)</td>
                  <td className="px-4 py-3">Deterministic (without padding)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-lg border border-slate-700 shadow-lg">
          <h3 className="text-lg font-bold text-white mb-4">Key Size Security Equivalents</h3>
          <div className="space-y-6">
             <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                    <span>80-bit Security</span>
                </div>
                <div className="h-6 w-full bg-slate-900 rounded flex overflow-hidden">
                    <div className="bg-primary flex items-center justify-center text-[10px] text-white" style={{width: '60%'}}>El-Gamal 1024-bit</div>
                    <div className="bg-blue-500 flex items-center justify-center text-[10px] text-white" style={{width: '60%'}}>RSA 1024-bit</div>
                    <div className="bg-green-500 flex items-center justify-center text-[10px] text-white" style={{width: '10%'}}>ECC 160</div>
                </div>
             </div>

             <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                    <span>112-bit Security</span>
                </div>
                <div className="h-6 w-full bg-slate-900 rounded flex overflow-hidden">
                    <div className="bg-primary flex items-center justify-center text-[10px] text-white" style={{width: '80%'}}>El-Gamal 2048-bit</div>
                    <div className="bg-blue-500 flex items-center justify-center text-[10px] text-white" style={{width: '80%'}}>RSA 2048-bit</div>
                    <div className="bg-green-500 flex items-center justify-center text-[10px] text-white" style={{width: '15%'}}>ECC 224</div>
                </div>
             </div>
             
             <div className="text-xs text-slate-500 mt-4">
               * ECC provides equivalent security with much smaller keys, making it preferred for modern mobile/IoT apps.
             </div>
          </div>
        </div>
      </div>

      <div className="bg-surface p-6 rounded-lg border border-slate-700 shadow-lg">
         <h3 className="text-lg font-bold text-white mb-4">Why use El-Gamal?</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-4 bg-slate-900 rounded border border-slate-600">
                <h4 className="font-bold text-green-400 mb-2">Homomorphic Properties</h4>
                <p className="text-sm text-slate-400">
                   El-Gamal is multiplicatively homomorphic. The product of two ciphertexts decrypts to the product of their plaintexts. 
                   Useful for voting protocols and secure multiparty computation.
                </p>
             </div>
             <div className="p-4 bg-slate-900 rounded border border-slate-600">
                <h4 className="font-bold text-yellow-400 mb-2">Semantic Security</h4>
                <p className="text-sm text-slate-400">
                   Because it uses a random <span className="font-mono">k</span> for every encryption, encrypting the same message twice results in different ciphertexts. This resists chosen-plaintext attacks better than raw RSA.
                </p>
             </div>
         </div>
      </div>
    </div>
  );
};

export default Comparison;
