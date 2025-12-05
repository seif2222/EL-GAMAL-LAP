import React, { useState } from 'react';
import { generateKeys, encryptMessage, decryptMessage } from '../services/cryptoService';
import { LogEntry } from '../types';

interface BatchTestProps {
    addLog: (log: Omit<LogEntry, 'id' | 'timestamp'>) => void;
}

const BatchTest: React.FC<BatchTestProps> = ({ addLog }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<{
      totalTime: number;
      avgTime: number;
      successCount: number;
      failCount: number;
      iterations: number;
      timings: number[];
  } | null>(null);

  const runBenchmark = async () => {
    setIsRunning(true);
    setResults(null);
    const iterations = 100; // Small batch for JS demo
    let success = 0;
    let fail = 0;
    let timings: number[] = [];
    
    addLog({ type: 'info', message: `Starting batch test (N=${iterations})...` });
    
    setTimeout(async () => {
        const startTotal = performance.now();
        
        try {
            const keys = await generateKeys(16);
            
            for (let i = 0; i < iterations; i++) {
                const startOp = performance.now();
                try {
                    const msg = (Math.floor(Math.random() * 100)).toString();
                    const enc = encryptMessage(msg, keys);
                    const dec = decryptMessage(enc, keys);
                    
                    if (dec.m === msg) success++;
                    else fail++;
                } catch (e) {
                    fail++;
                }
                const endOp = performance.now();
                timings.push(endOp - startOp);
            }
            
            const endTotal = performance.now();
            const totalTime = endTotal - startTotal;
            
            setResults({
                totalTime,
                avgTime: totalTime / iterations,
                successCount: success,
                failCount: fail,
                iterations,
                timings
            });
            
            addLog({ 
                type: 'success', 
                message: `Batch test complete. Success: ${success}/${iterations}`,
                details: `Avg Time: ${(totalTime / iterations).toFixed(2)}ms`
            });
            
        } catch (e: any) {
            addLog({ type: 'error', message: 'Benchmark crashed', details: e.message });
        } finally {
            setIsRunning(false);
        }
    }, 100);
  };

  return (
    <div className="p-6 h-full overflow-y-auto">
        <h2 className="text-2xl font-bold text-white mb-6">Performance Benchmarking & Testing</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-surface p-6 rounded-lg border border-slate-700">
                <h3 className="text-lg font-medium text-slate-300 mb-4">Configuration</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center bg-slate-900 p-3 rounded">
                        <span className="text-slate-400">Environment</span>
                        <span className="text-primary font-mono text-sm">Browser (JS/BigInt)</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-900 p-3 rounded">
                        <span className="text-slate-400">Iterations</span>
                        <span className="text-white font-mono">100</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-900 p-3 rounded">
                        <span className="text-slate-400">Key Size</span>
                        <span className="text-white font-mono">16-bit (Demo)</span>
                    </div>
                    
                    <button
                        onClick={runBenchmark}
                        disabled={isRunning}
                        className="w-full mt-4 py-3 bg-primary hover:bg-primaryHover text-white font-bold rounded shadow-lg disabled:bg-slate-700 transition-colors"
                    >
                        {isRunning ? 'Running Tests...' : 'Start Benchmark'}
                    </button>
                </div>
            </div>
            
            <div className="bg-surface p-6 rounded-lg border border-slate-700">
                 <h3 className="text-lg font-medium text-slate-300 mb-4">Results</h3>
                 {!results ? (
                     <div className="h-48 flex items-center justify-center text-slate-600 border border-dashed border-slate-700 rounded">
                         Waiting for run...
                     </div>
                 ) : (
                     <div className="space-y-4 animate-fadeIn">
                         <div className="grid grid-cols-2 gap-4">
                             <div className="bg-slate-900 p-4 rounded text-center">
                                 <div className="text-2xl font-bold text-green-500">{results.successCount}</div>
                                 <div className="text-xs text-slate-500 uppercase">Successful Ops</div>
                             </div>
                             <div className="bg-slate-900 p-4 rounded text-center">
                                 <div className="text-2xl font-bold text-blue-400">{results.avgTime.toFixed(2)}ms</div>
                                 <div className="text-xs text-slate-500 uppercase">Avg Time / Op</div>
                             </div>
                         </div>
                         
                         <div className="bg-black/30 p-4 rounded font-mono text-xs text-slate-400">
                             <p>Total Time: {results.totalTime.toFixed(2)}ms</p>
                             <p>Throughput: ~{(1000 / results.avgTime).toFixed(1)} ops/sec</p>
                         </div>
                     </div>
                 )}
            </div>
        </div>

        {results && (
          <div className="bg-surface p-6 rounded-lg border border-slate-700">
             <h3 className="text-lg font-medium text-slate-300 mb-6">Time Analysis (Sample Distribution)</h3>
             <div className="h-40 flex items-end gap-1 border-b border-slate-600 pb-2">
                {results.timings.slice(0, 50).map((t, i) => (
                   <div 
                      key={i} 
                      className="bg-blue-500 hover:bg-blue-400 transition-colors w-full relative group"
                      style={{ height: `${Math.min(100, (t / (Math.max(...results.timings) * 1.1)) * 100)}%` }}
                   >
                     <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block bg-black text-white text-[10px] p-1 rounded whitespace-nowrap z-10">
                        {t.toFixed(2)}ms
                     </div>
                   </div>
                ))}
             </div>
             <div className="flex justify-between text-xs text-slate-500 mt-2">
               <span>Iter 0</span>
               <span>Showing first 50 iterations</span>
               <span>Iter 50</span>
             </div>
          </div>
        )}
    </div>
  );
};

export default BatchTest;
