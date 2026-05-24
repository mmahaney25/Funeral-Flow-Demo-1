'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

interface AutofillField {
  id: string; label: string; group: string; type: string; required: boolean;
  value: string | null; status: 'done' | 'review' | 'missing';
  source_doc_id: string | null; source_field: string | null;
}
interface AutofillResult {
  form: { id: string; title: string; agency: string; revision: string };
  fields: AutofillField[]; done: number; missing: number; total: number;
}

const STATUS_COLORS = { done: 'bg-[rgba(168,201,160,0.25)] text-[#557a4f]', review: 'bg-[#fdf8ef] text-[#8a6d35]', missing: 'bg-[#f5e6e0] text-[#a85a3c]' };

export default function AutofillPage() {
  const [results, setResults] = useState<AutofillResult[]>([]);
  const [selected, setSelected] = useState<AutofillResult | null>(null);
  const [showPdf, setShowPdf] = useState(false);

  useEffect(() => {
    fetch('/api/autofill').then(r => r.json()).then(d => setResults(d.results));
  }, []);

  if (selected) {
    return (
      <div className="max-w-4xl mx-auto py-10 px-6">
        <button onClick={() => { setSelected(null); setShowPdf(false); }} className="text-sm text-[#5b7a47] hover:underline mb-4 flex items-center gap-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          Back to forms
        </button>
        <div className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-[#2b2e2a]">{selected.form.title}</h2>
              <p className="text-sm text-[#74786f]">{selected.form.agency} — {selected.form.revision}</p>
            </div>
            <button onClick={() => setShowPdf(!showPdf)} className="btn-secondary text-sm">
              {showPdf ? 'Hide PDF' : 'Preview PDF'}
            </button>
          </div>

          {showPdf && (
            <div className="mb-6 bg-[#faf8f3] rounded-lg border border-[rgba(43,46,42,0.08)] p-4">
              <div className="bg-white border rounded p-6 min-h-[300px] font-mono text-xs leading-relaxed">
                <div className="text-center mb-4 font-bold text-sm">{selected.form.title.toUpperCase()}</div>
                <div className="border-b pb-2 mb-2 font-bold">Section A — Decedent Information</div>
                {selected.fields.filter(f => f.group === 'decedent' || f.group === 'estate' || f.group === 'account').map(f => (
                  <div key={f.id} className="flex justify-between py-1 border-b border-dashed border-gray-200">
                    <span className="text-[#74786f]">{f.label}:</span>
                    <span className={f.value ? 'text-[#2b2e2a] font-medium' : 'text-[#a85a3c] italic'}>{f.value || '[MISSING]'}</span>
                  </div>
                ))}
                <div className="border-b pb-2 mb-2 mt-4 font-bold">Section B — Claimant / Fiduciary</div>
                {selected.fields.filter(f => f.group === 'claimant' || f.group === 'fiduciary' || f.group === 'requestor').map(f => (
                  <div key={f.id} className="flex justify-between py-1 border-b border-dashed border-gray-200">
                    <span className="text-[#74786f]">{f.label}:</span>
                    <span className={f.value ? 'text-[#2b2e2a] font-medium' : 'text-[#a85a3c] italic'}>{f.value || '[MISSING]'}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            {selected.fields.map(f => (
              <div key={f.id} className="flex items-center gap-3 p-3 rounded-lg bg-[#faf8f3] border border-[rgba(43,46,42,0.08)]">
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#2b2e2a]">{f.label}</p>
                  <p className="text-sm text-[#4a4d48]">{f.value || '—'}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[f.status]}`}>
                  {f.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <h1 className="text-[#2b2e2a] mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '34px', fontWeight: 400 }}>Document Autofill</h1>
      <p className="text-sm text-[#74786f] mb-6">Extracted data from uploaded documents automatically fills government and institutional forms.</p>

      <div className="grid grid-cols-2 gap-4 mb-8 bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-6">
        <div>
          <h3 className="text-sm font-semibold text-[#2b2e2a] mb-2">Uploaded Document</h3>
          <div className="bg-amber-50 rounded-lg border border-amber-200 p-4 min-h-[180px] flex flex-col items-center justify-center">
            <div className="font-mono text-[10px] leading-tight text-amber-900 opacity-80 whitespace-pre-wrap text-center">
{`  Jas. T. Calloway & Sons
  Bright Leaf Tobacco Co.
  Danville, Virginia

  Rec'd of Mr. Wm. Henderson
  47 hhds. bright leaf @ $12.50
  Total: $587.50
  Date: March 14, 1847
  Witness: J.R. Patterson`}
            </div>
            <p className="text-xs text-amber-700 mt-3 font-medium">1847 Tobacco Ledger — Original</p>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-[#2b2e2a] mb-2">Extracted Text</h3>
          <div className="bg-[rgba(168,201,160,0.1)] rounded-lg border border-[#c8d0a8] p-4 min-h-[180px]">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between"><span className="text-[#74786f]">Company:</span><span className="font-medium text-[#2b2e2a]">Jas. T. Calloway & Sons</span></div>
              <div className="flex justify-between"><span className="text-[#74786f]">Business:</span><span className="font-medium text-[#2b2e2a]">Bright Leaf Tobacco Co.</span></div>
              <div className="flex justify-between"><span className="text-[#74786f]">Location:</span><span className="font-medium text-[#2b2e2a]">Danville, Virginia</span></div>
              <div className="flex justify-between"><span className="text-[#74786f]">Seller:</span><span className="font-medium text-[#2b2e2a]">Mr. Wm. Henderson</span></div>
              <div className="flex justify-between"><span className="text-[#74786f]">Quantity:</span><span className="font-medium text-[#2b2e2a]">47 hhds. bright leaf</span></div>
              <div className="flex justify-between"><span className="text-[#74786f]">Price:</span><span className="font-medium text-[#2b2e2a]">$12.50 / unit</span></div>
              <div className="flex justify-between"><span className="text-[#74786f]">Total:</span><span className="font-medium text-[#2b2e2a]">$587.50</span></div>
              <div className="flex justify-between"><span className="text-[#74786f]">Date:</span><span className="font-medium text-[#2b2e2a]">March 14, 1847</span></div>
              <div className="flex justify-between"><span className="text-[#74786f]">Witness:</span><span className="font-medium text-[#2b2e2a]">J.R. Patterson</span></div>
            </div>
            <p className="text-xs text-[#557a4f] mt-3 font-medium">100% extraction accuracy</p>
          </div>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-[#2b2e2a] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 400 }}>Auto-filled Forms</h2>
      <div className="space-y-3">
        {results.map(r => {
          const pct = Math.round((r.done / r.total) * 100);
          return (
            <div key={r.form.id} onClick={() => setSelected(r)} className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-5 cursor-pointer hover:border-[#a3ad84] transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#2b2e2a]">{r.form.title}</h3>
                  <p className="text-xs text-[#74786f]">{r.form.agency}</p>
                </div>
                <span className="text-sm font-bold text-[#5b7a47]">{pct}%</span>
              </div>
              <div className="w-full h-2 bg-[rgba(43,46,42,0.08)] rounded-full overflow-hidden">
                <div className="h-full bg-[#a3ad84] rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
              <div className="flex gap-3 mt-2 text-xs text-[#74786f]">
                <span className="text-[#557a4f]">{r.done} filled</span>
                <span className="text-[#a85a3c]">{r.missing} missing</span>
                <span>{r.total} total</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end mt-6">
        <Link href="/letters" className="btn-primary">
          Continue to Letters
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </Link>
      </div>
    </div>
  );
}
