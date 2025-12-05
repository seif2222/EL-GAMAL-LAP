import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Logger from './components/Logger';
import KeyGen from './views/KeyGen';
import EncryptDecrypt from './views/EncryptDecrypt';
import Visualizer from './views/Visualizer';
import BatchTest from './views/BatchTest';
import Tutorial from './views/Tutorial';
import Comparison from './views/Comparison';
import Report from './views/Report';
import { AppView, KeyPair, LogEntry } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.OVERVIEW);
  const [keys, setKeys] = useState<KeyPair | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const addLog = (log: Omit<LogEntry, 'id' | 'timestamp'>) => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      ...log
    };
    setLogs(prev => [...prev, newLog]);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.KEYGEN:
        return <KeyGen setKeys={setKeys} addLog={addLog} />;
      case AppView.ENCRYPT_DECRYPT:
        return <EncryptDecrypt keys={keys} addLog={addLog} />;
      case AppView.VISUALIZATION:
        return <Visualizer />;
      case AppView.BATCH_TEST:
        return <BatchTest addLog={addLog} />;
      case AppView.TUTORIAL:
        return <Tutorial />;
      case AppView.COMPARISON:
        return <Comparison />;
      case AppView.REPORT:
        return <Report keys={keys} logs={logs} />;
      case AppView.OVERVIEW:
      default:
        return (
          <div className="p-8 max-w-4xl mx-auto text-slate-300">
            <h1 className="text-4xl font-bold text-white mb-6">El-Gamal Cryptosystem Lab</h1>
            <p className="text-lg mb-8 leading-relaxed">
              Welcome to the professional-grade interactive laboratory for the El-Gamal encryption system. 
              This suite is designed for education, testing, and cryptographic visualization.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-surface p-6 rounded-lg border border-slate-700 hover:border-primary transition-colors cursor-pointer" onClick={() => setCurrentView(AppView.TUTORIAL)}>
                <div className="text-primary text-4xl mb-4">01</div>
                <h3 className="text-xl font-bold text-white mb-2">Learn</h3>
                <p className="text-sm text-slate-400">Step-by-step tutorials, mathematical formulas, and historical references.</p>
              </div>
              <div className="bg-surface p-6 rounded-lg border border-slate-700 hover:border-primary transition-colors cursor-pointer" onClick={() => setCurrentView(AppView.VISUALIZATION)}>
                <div className="text-primary text-4xl mb-4">02</div>
                <h3 className="text-xl font-bold text-white mb-2">Visualize</h3>
                <p className="text-sm text-slate-400">See the math come to life with 3D models and exportable video animations.</p>
              </div>
              <div className="bg-surface p-6 rounded-lg border border-slate-700 hover:border-primary transition-colors cursor-pointer" onClick={() => setCurrentView(AppView.KEYGEN)}>
                <div className="text-primary text-4xl mb-4">03</div>
                <h3 className="text-xl font-bold text-white mb-2">Execute</h3>
                <p className="text-sm text-slate-400">Generate real keys, encrypt messages, and run performance benchmarks.</p>
              </div>
            </div>

            <div className="bg-blue-900/20 border border-blue-900/50 p-6 rounded-lg">
                <h4 className="font-bold text-blue-400 mb-2">Getting Started</h4>
                <p className="text-sm mb-2">
                    1. Go to <strong>Key Generation</strong> to create your Prime P, Generator G, and Keys.
                </p>
                <p className="text-sm mb-2">
                    2. Use <strong>Encrypt & Decrypt</strong> to test the algorithm with custom text or numbers.
                </p>
                <p className="text-sm">
                    3. Visit <strong>Generate Report</strong> to save your work as a PDF.
                </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-screen bg-background text-textMain overflow-hidden">
      <Navbar currentView={currentView} setView={setCurrentView} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 relative overflow-hidden">
            {renderView()}
        </main>
        
        {/* Logger Panel (Bottom) - Hidden in Report view for clean printing */}
        {currentView !== AppView.REPORT && (
          <div className="h-48 p-2 bg-surface border-t border-slate-700 print:hidden">
             <Logger logs={logs} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
