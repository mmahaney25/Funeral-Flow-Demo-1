'use client';
import { useState } from 'react';
import Link from 'next/link';

type Step = 'identify' | 'connect' | 'confirm' | 'status';
const STEPS: { id: Step; label: string }[] = [
  { id: 'identify', label: 'Identify' },
  { id: 'connect', label: 'Connect Bank' },
  { id: 'confirm', label: 'Confirm' },
  { id: 'status', label: 'Status' },
];

const CHECKLIST = [
  { category: 'Streaming', items: ['Netflix', 'Hulu', 'Disney+', 'Spotify', 'Apple Music'] },
  { category: 'Phone Plans', items: ['AT&T', 'Verizon', 'T-Mobile'] },
  { category: 'Insurance', items: ['Life Alert', 'AARP', 'Supplemental health'] },
  { category: 'Gym & Fitness', items: ['Planet Fitness', 'Peloton', 'SilverSneakers'] },
  { category: 'Cloud Storage', items: ['iCloud', 'Google One', 'Dropbox'] },
  { category: 'News & Media', items: ['NYT', 'WSJ', 'Local newspaper'] },
];

interface Sub { id: string; merchant: string; amount: number; freq: string; category: string; selected: boolean; }
const MOCK_SUBS: Sub[] = [
  { id: 'm1', merchant: 'AT&T Wireless', amount: 89.99, freq: 'Monthly', category: 'Phone Plans', selected: false },
  { id: 'm2', merchant: 'Netflix', amount: 15.49, freq: 'Monthly', category: 'Streaming', selected: false },
  { id: 'm3', merchant: 'Spotify', amount: 10.99, freq: 'Monthly', category: 'Streaming', selected: false },
  { id: 'm4', merchant: 'Life Alert', amount: 49.95, freq: 'Monthly', category: 'Insurance', selected: false },
  { id: 'm5', merchant: 'Planet Fitness', amount: 24.99, freq: 'Monthly', category: 'Gym & Fitness', selected: false },
  { id: 'm6', merchant: 'Comcast Xfinity', amount: 129.99, freq: 'Monthly', category: 'Utilities', selected: false },
  { id: 'm7', merchant: 'State Farm Insurance', amount: 156.00, freq: 'Monthly', category: 'Insurance', selected: false },
];

const TIER_COLORS: Record<string, string> = { Email: 'bg-[rgba(168,201,160,0.25)] text-[#557a4f]', Letter: 'bg-[#fdf8ef] text-[#8a6d35]', Phone: 'bg-[#f5e6e0] text-[#a85a3c]' };
const MOCK_TIERS = ['Email', 'Email', 'Letter', 'Email', 'Phone', 'Letter', 'Email'];

export default function SubscriptionsPage() {
  const [step, setStep] = useState<Step>('identify');
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [subs, setSubs] = useState(MOCK_SUBS);
  const [connected, setConnected] = useState(false);

  const stepIdx = STEPS.findIndex(s => s.id === step);

  const goNext = () => {
    const idx = STEPS.findIndex(s => s.id === step);
    if (idx < STEPS.length - 1) setStep(STEPS[idx + 1].id);
  };
  const goBack = () => {
    const idx = STEPS.findIndex(s => s.id === step);
    if (idx > 0) setStep(STEPS[idx - 1].id);
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <h1 className="text-[#2b2e2a] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '34px', fontWeight: 400 }}>Subscription Cancellations</h1>

      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
              i < stepIdx ? 'bg-[#5b7a47] text-white' : i === stepIdx ? 'bg-[#5b7a47] text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {i < stepIdx ? '✓' : i + 1}
            </div>
            <span className={`text-sm font-medium ${i === stepIdx ? 'text-[#5b7a47]' : 'text-[#74786f]'}`}>{s.label}</span>
            {i < STEPS.length - 1 && <div className={`h-0.5 w-8 ${i < stepIdx ? 'bg-[#5b7a47]' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      {step === 'identify' && (
        <div className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-6">
          <h2 className="text-lg font-semibold text-[#2b2e2a] mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 400 }}>Identify Subscriptions</h2>
          <p className="text-sm text-[#74786f] mb-4">Check the categories that your loved one may have had subscriptions in.</p>
          <div className="space-y-3">
            {CHECKLIST.map(cat => (
              <label key={cat.category} className="flex items-start gap-3 p-3 rounded-lg bg-[#faf8f3] border border-[rgba(43,46,42,0.08)] cursor-pointer hover:bg-[rgba(168,201,160,0.07)]">
                <input type="checkbox" checked={!!checked[cat.category]} onChange={e => setChecked({...checked, [cat.category]: e.target.checked})} className="mt-0.5 w-4 h-4 accent-[#5b7a47]" />
                <div>
                  <p className="text-sm font-semibold text-[#2b2e2a]">{cat.category}</p>
                  <p className="text-xs text-[#74786f]">{cat.items.join(', ')}</p>
                </div>
              </label>
            ))}
          </div>
          <button onClick={goNext} className="btn-primary w-full mt-6">Next — Connect Bank</button>
        </div>
      )}

      {step === 'connect' && (
        <div className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-6 text-center">
          <h2 className="text-lg font-semibold text-[#2b2e2a] mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 400 }}>Connect Bank Account</h2>
          <p className="text-sm text-[#74786f] mb-6">Securely connect a bank account to automatically detect recurring charges.</p>
          {!connected ? (
            <button onClick={() => setConnected(true)} className="btn-primary mx-auto">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
              Connect with Plaid
            </button>
          ) : (
            <div className="bg-[rgba(168,201,160,0.15)] border border-[#a3ad84] rounded-xl p-4 inline-flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5b7a47" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              <span className="text-sm font-medium text-[#557a4f]">Bank connected successfully (Sandbox)</span>
            </div>
          )}
          <div className="flex gap-3 mt-6">
            <button onClick={goBack} className="btn-secondary flex-1">Back</button>
            <button onClick={goNext} className="btn-primary flex-1" disabled={!connected}>Next — Confirm</button>
          </div>
        </div>
      )}

      {step === 'confirm' && (
        <div className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-6">
          <h2 className="text-lg font-semibold text-[#2b2e2a] mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 400 }}>Confirm Subscriptions</h2>
          <p className="text-sm text-[#74786f] mb-4">Review detected subscriptions and select which ones to cancel.</p>
          <div className="space-y-2">
            {subs.map(s => (
              <label key={s.id} className="flex items-center gap-3 p-3 rounded-lg bg-[#faf8f3] border border-[rgba(43,46,42,0.08)] cursor-pointer hover:bg-[rgba(168,201,160,0.07)]">
                <input type="checkbox" checked={s.selected} onChange={() => setSubs(subs.map(x => x.id === s.id ? {...x, selected: !x.selected} : x))} className="w-4 h-4 accent-[#5b7a47]" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#2b2e2a]">{s.merchant}</p>
                  <p className="text-xs text-[#74786f]">{s.category} — {s.freq}</p>
                </div>
                <span className="text-sm font-bold text-[#2b2e2a]">${s.amount.toFixed(2)}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <button onClick={goBack} className="btn-secondary flex-1">Back</button>
            <button onClick={goNext} className="btn-primary flex-1">Cancel Selected</button>
          </div>
        </div>
      )}

      {step === 'status' && (
        <div className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-6">
          <h2 className="text-lg font-semibold text-[#2b2e2a] mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 400 }}>Cancellation Status</h2>
          <p className="text-sm text-[#74786f] mb-4">Tracking cancellation progress for each subscription.</p>
          <div className="space-y-2">
            {subs.filter(s => s.selected).length === 0
              ? subs.map((s, i) => (
                  <div key={s.id} className="flex items-center gap-3 p-3 rounded-lg bg-[#faf8f3] border border-[rgba(43,46,42,0.08)]">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#2b2e2a]">{s.merchant}</p>
                      <p className="text-xs text-[#74786f]">${s.amount.toFixed(2)}/mo</p>
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${TIER_COLORS[MOCK_TIERS[i]]}`}>{MOCK_TIERS[i]}</span>
                  </div>
                ))
              : subs.filter(s => s.selected).map((s, i) => (
                  <div key={s.id} className="flex items-center gap-3 p-3 rounded-lg bg-[#faf8f3] border border-[rgba(43,46,42,0.08)]">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#2b2e2a]">{s.merchant}</p>
                      <p className="text-xs text-[#74786f]">${s.amount.toFixed(2)}/mo</p>
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${TIER_COLORS[MOCK_TIERS[i % MOCK_TIERS.length]]}`}>{MOCK_TIERS[i % MOCK_TIERS.length]}</span>
                  </div>
                ))
            }
          </div>
          <div className="flex gap-3 mt-6">
            <button onClick={goBack} className="btn-secondary flex-1">Back</button>
            <Link href="/phone-calls" className="btn-primary flex-1 text-center">Continue to Phone Calls</Link>
          </div>
        </div>
      )}
    </div>
  );
}
