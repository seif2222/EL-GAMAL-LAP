import React from 'react';
import { AppView } from '../types';

interface NavbarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: AppView.OVERVIEW, label: 'Overview', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: AppView.TUTORIAL, label: 'Tutorial & Math', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { id: AppView.KEYGEN, label: 'Key Generation', icon: 'M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11.536 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z' },
    { id: AppView.ENCRYPT_DECRYPT, label: 'Encrypt & Decrypt', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
    { id: AppView.VISUALIZATION, label: '3D Visualization', icon: 'M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5' },
    { id: AppView.BATCH_TEST, label: 'Batch Tests', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { id: AppView.COMPARISON, label: 'Algorithm Compare', icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3' },
    { id: AppView.REPORT, label: 'Generate Report', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  ];

  return (
    <nav className="w-64 bg-surface border-r border-slate-700 h-screen flex flex-col shadow-2xl z-10 print:hidden">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-primary tracking-wider">EL-GAMAL<span className="text-white">LAB</span></h1>
        <p className="text-xs text-textMuted mt-1">v1.1.0 | Professional</p>
      </div>
      <div className="flex-1 py-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center px-6 py-3 transition-colors duration-200 group border-l-4 ${
              currentView === item.id
                ? 'bg-slate-700/50 border-primary text-white'
                : 'border-transparent text-textMuted hover:bg-slate-700/30 hover:text-white'
            }`}
          >
            <svg className={`w-5 h-5 mr-3 ${currentView === item.id ? 'text-primary' : 'text-slate-500 group-hover:text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
            </svg>
            <span className="font-medium text-sm text-left">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="p-4 border-t border-slate-700">
        <div className="bg-slate-900 rounded p-3 text-xs text-center text-textMuted border border-slate-800">
          <p>System Status: <span className="text-green-500">Online</span></p>
          <p className="mt-1">Crypto Engine: <span className="text-blue-400">JS/BigInt</span></p>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;