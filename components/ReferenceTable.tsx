
import React from 'react';

const COMPARISONS = [
  {
    concept: 'DDoS Detection',
    tcp: 'Look for incomplete SYN handshakes.',
    quic: 'Identify "Initial Packet Floods" and high CPU usage due to decryption attempts.'
  },
  {
    concept: 'Evidence Retrieval',
    tcp: 'Read cleartext HTTP headers in a PCAP.',
    quic: 'Use an SSLKEYLOGFILE to decrypt and view HTTP/3 headers in Wireshark.'
  },
  {
    concept: 'Suspect Tracking',
    tcp: 'Log source IP address changes.',
    quic: 'Track the Connection ID (CID), which stays the same even if the user\'s IP changes.'
  }
];

const QUIC_STEPS = [
  { step: 'Set Environment Var', detail: 'Windows/Linux: export SSLKEYLOGFILE="/path/to/keylog.txt"' },
  { step: 'Browser Launch', detail: 'Launch Chrome/Firefox from the same terminal session to ensure session keys are written.' },
  { step: 'Wireshark Integration', detail: 'Edit > Preferences > Protocols > TLS. Point (Pre)-Master-Secret log filename to your keylog.txt.' }
];

const GENERAL_STRATEGIES = [
  { type: 'Virus', strategy: 'Isolate infected systems, image the RAM, and perform signature-based scanning.' },
  { type: 'Fraud', strategy: 'Trace financial transactions and audit system logs for unauthorized account creations.' },
  { type: 'Logic Bomb', strategy: 'Perform code review of recent commits, analyze system triggers, and audit scheduling services.' },
  { type: 'Rainbow Table', strategy: 'Identify password file breaches, analyze salt usage, and check for high-entropy compute patterns.' }
];

const ReferenceTable: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Protocol Comparison Table */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-slate-800/50 px-6 py-4 border-b border-slate-700">
          <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            Forensic Strategy: TCP vs QUIC
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950">
                <th className="px-6 py-3 font-bold text-slate-400 uppercase tracking-tighter border-b border-slate-800">Concept</th>
                <th className="px-6 py-3 font-bold text-blue-400 uppercase tracking-tighter border-b border-slate-800">TCP Forensic Strategy (Old)</th>
                <th className="px-6 py-3 font-bold text-emerald-400 uppercase tracking-tighter border-b border-slate-800">QUIC Forensic Strategy (New)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {COMPARISONS.map((item) => (
                <tr key={item.concept} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-300">{item.concept}</td>
                  <td className="px-6 py-4 text-blue-300/80 italic">{item.tcp}</td>
                  <td className="px-6 py-4 text-emerald-300/80 font-medium">{item.quic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Practical QUIC Decryption Guide */}
      <div className="bg-slate-900/40 border border-emerald-900/50 rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-emerald-900/20 px-6 py-4 border-b border-emerald-900/50">
          <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-300 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
            Practical Implementation: SSLKEYLOGFILE
          </h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {QUIC_STEPS.map((q, idx) => (
            <div key={idx} className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
              <span className="text-[10px] font-bold text-emerald-500 mb-1 block uppercase tracking-tighter">{q.step}</span>
              <p className="text-xs text-slate-300 mono leading-relaxed">{q.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* General Attack Strategies */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-slate-800/50 px-6 py-4 border-b border-slate-700">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Common Computer Crime Registry
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950">
                <th className="px-6 py-3 font-bold text-slate-400 uppercase tracking-tighter border-b border-slate-800">Attack Type</th>
                <th className="px-6 py-3 font-bold text-slate-400 uppercase tracking-tighter border-b border-slate-800">Forensic Strategy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {GENERAL_STRATEGIES.map((item) => (
                <tr key={item.type} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-emerald-500/90 whitespace-nowrap">{item.type}</td>
                  <td className="px-6 py-4 text-slate-300 leading-relaxed">{item.strategy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReferenceTable;
