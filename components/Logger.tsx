import React, { useRef, useEffect } from 'react';
import { LogEntry } from '../types';

interface LoggerProps {
  logs: LogEntry[];
}

const Logger: React.FC<LoggerProps> = ({ logs }) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-black/40 border border-slate-700 rounded-lg p-4 font-mono text-xs h-full flex flex-col overflow-hidden shadow-inner">
      <div className="flex justify-between items-center mb-2 border-b border-slate-700 pb-2">
        <span className="text-slate-400 uppercase tracking-widest font-bold">Operation Log</span>
        <span className="flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
      </div>
      <div className="overflow-y-auto flex-1 space-y-1">
        {logs.length === 0 && <span className="text-slate-600 italic">No operations recorded yet...</span>}
        {logs.map((log) => (
          <div key={log.id} className="flex gap-2 animate-fadeIn">
            <span className="text-slate-500">[{log.timestamp.toLocaleTimeString()}]</span>
            <div className="flex-1">
              <span className={`font-bold mr-2 ${
                log.type === 'error' ? 'text-red-500' :
                log.type === 'success' ? 'text-green-500' :
                log.type === 'warning' ? 'text-yellow-500' : 'text-blue-400'
              }`}>
                {log.type.toUpperCase()}:
              </span>
              <span className="text-slate-300">{log.message}</span>
              {log.details && (
                <div className="ml-2 mt-1 pl-2 border-l-2 border-slate-700 text-slate-400 break-all">
                  {log.details}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
    </div>
  );
};

export default Logger;