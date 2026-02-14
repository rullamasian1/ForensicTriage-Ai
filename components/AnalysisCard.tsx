
import React from 'react';
import { ForensicAnalysis } from '../types';

interface AnalysisCardProps {
  analysis: ForensicAnalysis;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ analysis }) => {
  return (
    <div className={`border-l-4 ${analysis.isError ? 'border-red-500 bg-red-900/10' : 'border-emerald-500 bg-slate-800/40'} p-6 rounded-r-xl shadow-lg transition-all`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Classification</span>
          <h3 className="text-2xl font-bold text-emerald-400">{analysis.identifiedCrime}</h3>
        </div>
        <span className="text-xs text-slate-500 mono">
          ID: {analysis.id.toUpperCase()} • {new Date(analysis.timestamp).toLocaleTimeString()}
        </span>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-semibold text-slate-300 uppercase mb-2">Original Evidence Summary</h4>
        <p className="text-slate-400 italic bg-slate-900/50 p-3 rounded-lg border border-slate-700">
          "{analysis.evidenceDescription}"
        </p>
      </div>

      <div className="mb-8">
        <h4 className="text-sm font-semibold text-slate-300 uppercase mb-2 flex items-center">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Technical Mechanism
        </h4>
        <p className="text-slate-200 leading-relaxed text-lg">
          {analysis.keyConcept}
        </p>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-slate-300 uppercase mb-4 flex items-center">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Forensic Investigation Strategy
        </h4>
        <div className="space-y-6">
          {analysis.forensicStrategy.map((phase, idx) => (
            <div key={idx} className="bg-slate-900/30 p-4 rounded-lg border border-slate-700/50">
              <h5 className="text-emerald-300 font-bold mb-3 flex items-center">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs mr-2">
                  {idx + 1}
                </span>
                {phase.phase}
              </h5>
              <ul className="space-y-2">
                {phase.steps.map((step, sIdx) => (
                  <li key={sIdx} className="text-slate-300 flex items-start text-sm">
                    <span className="text-emerald-500 mr-2">•</span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalysisCard;
