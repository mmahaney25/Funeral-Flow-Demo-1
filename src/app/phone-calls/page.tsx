'use client';
import { useState } from 'react';

interface PhoneAccount {
  id: string; institution: string; phone: string; type: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Failed';
  transcript: string;
}

const ACCOUNTS: PhoneAccount[] = [
  { id: 'p1', institution: 'AT&T', phone: '(800) 331-0500', type: 'Telecom', status: 'Completed', transcript: 'Agent: Hello, I\'m calling on behalf of the estate of Barbara M. Johnson regarding account cancellation.\nRep: I can help with that. Can you provide the account number?\nAgent: Yes, the account number is 4821-7739-0012. We have a certified death certificate on file.\nRep: I\'ve located the account. I\'ll process the cancellation. You\'ll receive a final bill within 30 days.\nAgent: Thank you. Is there anything else needed?\nRep: No, the cancellation is confirmed. Reference number: ATT-2025-48291.' },
  { id: 'p2', institution: 'Pacific Gas & Electric', phone: '(800) 743-5000', type: 'Utility', status: 'Pending', transcript: '' },
  { id: 'p3', institution: 'State Farm Insurance', phone: '(800) 782-8332', type: 'Insurance', status: 'Pending', transcript: '' },
  { id: 'p4', institution: 'Comcast', phone: '(800) 934-6489', type: 'Utility', status: 'Pending', transcript: '' },
  { id: 'p5', institution: 'Chase Bank', phone: '(800) 935-9935', type: 'Financial', status: 'Pending', transcript: '' },
];

const STATUS_STYLES: Record<string, string> = {
  Pending: 'bg-[#e8e8e3] text-[#74786f]',
  'In Progress': 'bg-[#e3eaf2] text-[#3a5b86]',
  Completed: 'bg-[rgba(168,201,160,0.25)] text-[#557a4f]',
  Failed: 'bg-[#f5e6e0] text-[#a85a3c]',
};

const TYPE_COLORS: Record<string, string> = {
  Telecom: 'bg-[#e3eaf2] text-[#3a5b86]',
  Utility: 'bg-[#f5e6e0] text-[#a85a3c]',
  Insurance: 'bg-[#fdf8ef] text-[#8a6d35]',
  Financial: 'bg-[rgba(168,201,160,0.25)] text-[#557a4f]',
};

export default function PhoneCallsPage() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ p1: true });

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <h1 className="text-[#2b2e2a] mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '34px', fontWeight: 400 }}>AI Phone Calls</h1>
      <p className="text-sm text-[#74786f] mb-6">Our AI voice agent calls institutions on your behalf to cancel or transfer accounts. No hold times, no stress.</p>

      <div className="space-y-3">
        {ACCOUNTS.map(acc => (
          <div key={acc.id} className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[rgba(168,201,160,0.15)] flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5b7a47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#2b2e2a]">{acc.institution}</p>
                    <p className="text-xs text-[#74786f]">{acc.phone}</p>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_STYLES[acc.status]}`}>{acc.status}</span>
                </div>
                <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mt-1 ${TYPE_COLORS[acc.type] || 'bg-[#e8e8e3] text-[#555]'}`}>{acc.type}</span>
              </div>
              <button
                onClick={() => {}}
                className="btn-primary text-sm px-4 py-1.5 flex-shrink-0"
              >
                Call
              </button>
            </div>

            <div className="mt-3">
              <button
                onClick={() => setExpanded({ ...expanded, [acc.id]: !expanded[acc.id] })}
                className="text-xs text-[#5b7a47] hover:underline flex items-center gap-1"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform ${expanded[acc.id] ? 'rotate-90' : ''}`}><path d="m9 18 6-6-6-6"/></svg>
                Transcript
              </button>
              {expanded[acc.id] && (
                <div className="mt-2 rounded-lg border border-[rgba(43,46,42,0.08)] bg-[#faf8f3] p-3 min-h-[60px]">
                  {acc.transcript ? (
                    <pre className="text-xs text-[#2b2e2a] whitespace-pre-wrap font-mono leading-relaxed">{acc.transcript}</pre>
                  ) : (
                    <p className="text-xs text-[#74786f] italic">Call transcript will appear here</p>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
