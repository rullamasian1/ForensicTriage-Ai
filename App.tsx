
import React, { useState } from 'react';
import { ForensicAnalysis } from './types';
import { analyzeEvidence } from './services/forensicsService';
import AnalysisCard from './components/AnalysisCard';
import ReferenceTable from './components/ReferenceTable';

const EXAMPLES = [
  { label: "QUIC Legitimate", text: "Log showing UDP 443 traffic with a 0-RTT handshake and a consistent Connection ID." },
  { label: "QUIC Flood", text: "Massive influx of 'Initial' QUIC packets with spoofed source IPs; server CPU is spiking trying to verify decryption headers." },
  { label: "TCP Handshake", text: "Log showing: Client sends SYN, Server sends SYN-ACK, Client sends ACK. Connection established." },
  { label: "TCP SYN Flood", text: "Log showing: 10,000 SYN requests per second from a single IP. Server is non-responsive." },
  { label: "Logic Bomb", text: "Code found in production: if (date == '2025-12-25') { delete_all_records(); }" },
  { label: "Identity Theft", text: "Multiple accounts opened in a victim's name using stolen PII found on a discarded hard drive." }
];

const App: React.FC = () => {
  const [evidence, setEvidence] = useState('');
  const [history, setHistory] = useState<ForensicAnalysis[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedAnalysis, setSelectedAnalysis] = useState<ForensicAnalysis | null>(null);

  const handleAnalyze = async (e?: React.FormEvent, manualText?: string) => {
    if (e) e.preventDefault();
    const textToAnalyze = manualText || evidence;
    if (!textToAnalyze.trim() || isAnalyzing) return;

    setIsAnalyzing(true);
    try {
      const result = await analyzeEvidence(textToAnalyze);
      setHistory(prev => [result, ...prev]);
      setSelectedAnalysis(result);
      if (!manualText) setEvidence('');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearHistory = () => {
    if (confirm('Are you sure you want to clear all forensic records?')) {
      setHistory([]);
      setSelectedAnalysis(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 font-sans">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-600 p-2 rounded-lg shadow-lg shadow-emerald-900/20">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">ForensicTriage <span className="text-emerald-500 italic">AI</span></h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Digital Forensics Investigator</p>
            </div>
          </div>
          <div className="hidden md:block">
            <span className="text-xs px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-slate-400 mono">
              REF: SY-FOR-3RD-ED
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Left Column: Input and History List */}
        <aside className="w-full lg:w-1/3 flex flex-col space-y-6">
          {/* Analysis Form */}
          <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-xl">
            <h2 className="text-sm font-bold uppercase text-slate-400 mb-4 tracking-wider">New Investigation</h2>
            <form onSubmit={(e) => handleAnalyze(e)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Evidence / Incident Description</label>
                <textarea
                  value={evidence}
                  onChange={(e) => setEvidence(e.target.value)}
                  placeholder="e.g. UDP 443 traffic with 0-RTT handshake..."
                  className="w-full h-32 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isAnalyzing || !evidence.trim()}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-900/20 transition-all flex items-center justify-center space-x-2"
              >
                {isAnalyzing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Processing Triage...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span>Analyze Evidence</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6">
              <h3 className="text-[10px] font-bold uppercase text-slate-500 mb-3 tracking-widest">Forensic Scenarios</h3>
              <div className="grid grid-cols-2 gap-2">
                {EXAMPLES.map((ex) => (
                  <button
                    key={ex.label}
                    onClick={() => handleAnalyze(undefined, ex.text)}
                    disabled={isAnalyzing}
                    className="text-[10px] px-2 py-2 bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-slate-400 hover:text-emerald-400 rounded-lg transition-all font-medium text-left truncate"
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Records History */}
          <div className="flex-1 bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
            <div className="p-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
              <h2 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Triage Records</h2>
              {history.length > 0 && (
                <button onClick={clearHistory} className="text-[10px] text-slate-500 hover:text-red-400 transition-colors uppercase font-bold">Clear All</button>
              )}
            </div>
            <div className="flex-1 overflow-y-auto max-h-[400px]">
              {history.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-slate-600 text-sm italic">No records yet. Start an investigation.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-800/50">
                  {history.map((record) => (
                    <button
                      key={record.id}
                      onClick={() => setSelectedAnalysis(record)}
                      className={`w-full text-left p-4 hover:bg-slate-800/50 transition-colors group ${selectedAnalysis?.id === record.id ? 'bg-slate-800/80 border-l-4 border-emerald-500' : ''}`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className={`text-sm font-bold ${record.isError ? 'text-red-400' : 'text-emerald-400'}`}>
                          {record.identifiedCrime}
                        </span>
                        <span className="text-[10px] text-slate-600 mono">
                          {new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate w-full">
                        {record.evidenceDescription}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Right Column: Detailed Analysis View or Reference Guide */}
        <section className="flex-1 flex flex-col space-y-8">
          {!selectedAnalysis ? (
            <>
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-3xl p-12 text-center bg-slate-900/10">
                <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mb-6 border border-slate-800 shadow-inner">
                  <svg className="w-8 h-8 text-emerald-500/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-400 mb-2 tracking-tight">Ready for Triage</h3>
                <p className="text-slate-500 max-w-sm text-sm">
                  Analyze incident logs or evidence descriptions to get immediate forensic classifications and strategies.
                </p>
              </div>

              <ReferenceTable />
            </>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center px-2">
                <button 
                  onClick={() => setSelectedAnalysis(null)} 
                  className="text-xs text-slate-500 hover:text-emerald-400 flex items-center transition-colors font-bold uppercase tracking-wider"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Reference
                </button>
              </div>
              
              <AnalysisCard analysis={selectedAnalysis} />
              
              <div className="bg-slate-900/30 p-4 rounded-xl border border-slate-800 flex items-center space-x-4">
                <div className="p-2 bg-slate-800 rounded-lg text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed italic">
                  Disclaimer: This triage analysis is provided by an AI model trained on specialized forensic literature and modern protocol specifications (QUIC/UDP).
                </p>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-700 text-[10px] uppercase font-bold tracking-widest">
            Expert System • System Forensics, Investigation, and Response, 3rd Edition Compliance • QUIC Enhanced
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
