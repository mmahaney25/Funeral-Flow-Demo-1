'use client';
import { useState } from 'react';
import Link from 'next/link';

interface Institution {
  name: string; category: string; address: string; phone: string;
  enclosures: string[]; mailingMethod: string;
}

const INSTITUTIONS: Institution[] = [
  { name: 'Wells Fargo', category: 'Financial', address: 'Wells Fargo Bereavement Services, P.O. Box 5765, Sioux Falls, SD 57117', phone: '1-800-869-3557', enclosures: ['Certified death certificate', 'Letters testamentary', 'Photo ID'], mailingMethod: 'Certified Mail' },
  { name: 'Fidelity', category: 'Financial', address: 'Fidelity Investments, Bereavement Services, P.O. Box 770001, Cincinnati, OH 45277', phone: '1-800-544-6666', enclosures: ['Certified death certificate', 'Letters testamentary', 'Photo ID'], mailingMethod: 'Certified Mail' },
  { name: 'Chase Bank', category: 'Financial', address: 'JPMorgan Chase, Estate Services, P.O. Box 36520, Louisville, KY 40233', phone: '1-800-935-9935', enclosures: ['Certified death certificate', 'Letters testamentary'], mailingMethod: 'Certified Mail' },
  { name: 'MetLife', category: 'Insurance', address: 'MetLife Claims Department, P.O. Box 6100, Scranton, PA 18505', phone: '1-800-638-5433', enclosures: ['Certified death certificate', 'Claim form', 'Photo ID'], mailingMethod: 'Certified Return Receipt' },
  { name: 'State Farm', category: 'Insurance', address: 'State Farm Life Insurance, One State Farm Plaza, Bloomington, IL 61710', phone: '1-800-782-8332', enclosures: ['Certified death certificate', 'Policy documents'], mailingMethod: 'Certified Mail' },
  { name: 'Pacific Gas & Electric', category: 'Utilities', address: 'PG&E Customer Service, P.O. Box 997300, Sacramento, CA 95899', phone: '1-800-743-5000', enclosures: ['Certified death certificate'], mailingMethod: 'Standard Mail' },
  { name: 'Comcast Xfinity', category: 'Utilities', address: 'Comcast Customer Service, 1701 JFK Blvd, Philadelphia, PA 19103', phone: '1-800-934-6489', enclosures: ['Certified death certificate', 'Account information'], mailingMethod: 'Standard Mail' },
  { name: 'Equifax', category: 'Credit Bureaus', address: 'Equifax Information Services, P.O. Box 105069, Atlanta, GA 30348', phone: '1-800-685-1111', enclosures: ['Certified death certificate', 'SSN documentation'], mailingMethod: 'Certified Mail' },
  { name: 'AT&T', category: 'Telecom', address: 'AT&T Customer Care, P.O. Box 5014, Carol Stream, IL 60197', phone: '1-800-331-0500', enclosures: ['Certified death certificate'], mailingMethod: 'Standard Mail' },
  { name: 'Social Security Administration', category: 'Government', address: 'SSA Office of Central Operations, 1500 Woodlawn Drive, Baltimore, MD 21241', phone: '1-800-772-1213', enclosures: ['Certified death certificate', 'SSN card or documentation'], mailingMethod: 'Certified Return Receipt' },
];

const CATEGORIES = ['Financial', 'Insurance', 'Utilities', 'Credit Bureaus', 'Telecom', 'Government'];
const CAT_COLORS: Record<string, string> = {
  Financial: 'bg-[rgba(168,201,160,0.25)] text-[#557a4f]',
  Insurance: 'bg-[#fdf8ef] text-[#8a6d35]',
  Utilities: 'bg-[#f5e6e0] text-[#a85a3c]',
  'Credit Bureaus': 'bg-[#e8e8e3] text-[#555]',
  Telecom: 'bg-[#e3eaf2] text-[#3a5b86]',
  Government: 'bg-[rgba(168,201,160,0.25)] text-[#557a4f]',
};

export default function LettersPage() {
  const [selected, setSelected] = useState<Institution | null>(null);
  const [accountForm, setAccountForm] = useState({ accountNumber: '', ownership: '', action: '' });
  const [letter, setLetter] = useState<{ inst: Institution; account: typeof accountForm } | null>(null);

  const handleGenerate = () => {
    if (selected && accountForm.accountNumber && accountForm.ownership && accountForm.action) {
      setLetter({ inst: selected, account: accountForm });
    }
  };

  const handleDownload = () => {
    if (!letter) return;
    const text = `TO:\n${letter.inst.name}\n${letter.inst.address}\n\nRE: Death Notification — Account ${letter.account.accountNumber}\n\nDear Sir or Madam,\n\nI am writing to notify you of the death of Barbara M. Johnson, who passed away on April 28, 2025. I am ${letter.account.ownership === 'sole' ? 'the executor of' : 'a joint holder on'} the account referenced above.\n\nI am requesting that you ${letter.account.action} the account.\n\nEnclosed please find:\n${letter.inst.enclosures.map(e => `  - ${e}`).join('\n')}\n\nPlease direct any correspondence to:\nJohn A. Johnson\n742 Evergreen Terrace\nSpringfield, IL 62704\n\nSincerely,\nJohn A. Johnson\nExecutor, Estate of Barbara M. Johnson`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `letter-${letter.inst.name.replace(/\s+/g, '-').toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (letter) {
    return (
      <div className="max-w-3xl mx-auto py-10 px-6">
        <button onClick={() => { setLetter(null); setSelected(null); setAccountForm({ accountNumber: '', ownership: '', action: '' }); }} className="text-sm text-[#5b7a47] hover:underline mb-4 flex items-center gap-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          Back to institutions
        </button>
        <div className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#2b2e2a]">Letter Preview — {letter.inst.name}</h2>
            <button onClick={handleDownload} className="btn-primary text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download
            </button>
          </div>
          <div className="bg-[#fffdf6] rounded-lg border p-6 font-mono text-sm leading-relaxed">
            <div className="mb-4">
              <p className="font-bold">{letter.inst.name}</p>
              <p className="text-[#74786f]">{letter.inst.address}</p>
            </div>
            <p className="font-bold mb-2">RE: Death Notification — Account {letter.account.accountNumber}</p>
            <p className="mb-3">Dear Sir or Madam,</p>
            <p className="mb-3">I am writing to notify you of the death of Barbara M. Johnson, who passed away on April 28, 2025. I am {letter.account.ownership === 'sole' ? 'the executor of' : 'a joint holder on'} the account referenced above.</p>
            <p className="mb-3">I am requesting that you {letter.account.action} the account.</p>
            <div className="mb-3">
              <p className="font-bold">Enclosures:</p>
              <ul className="list-disc pl-5">{letter.inst.enclosures.map((e, i) => <li key={i}>{e}</li>)}</ul>
            </div>
            <p className="mb-1">Mailing Method: <span className="font-bold">{letter.inst.mailingMethod}</span></p>
            <div className="mt-4 pt-4 border-t border-dashed">
              <p>Sincerely,</p>
              <p className="font-bold">John A. Johnson</p>
              <p className="text-[#74786f]">Executor, Estate of Barbara M. Johnson</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (selected) {
    return (
      <div className="max-w-2xl mx-auto py-10 px-6">
        <button onClick={() => setSelected(null)} className="text-sm text-[#5b7a47] hover:underline mb-4 flex items-center gap-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          Back to institutions
        </button>
        <div className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-6">
          <h2 className="text-lg font-semibold text-[#2b2e2a] mb-1">Account Details — {selected.name}</h2>
          <p className="text-sm text-[#74786f] mb-4">Enter the account information for the notification letter.</p>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#2b2e2a] block mb-1.5">Account Number</label>
              <input type="text" value={accountForm.accountNumber} onChange={e => setAccountForm({...accountForm, accountNumber: e.target.value})} className="input-field" placeholder="e.g. 4821-7739-0012" />
            </div>
            <div>
              <label className="text-sm font-medium text-[#2b2e2a] block mb-1.5">Ownership Type</label>
              <select value={accountForm.ownership} onChange={e => setAccountForm({...accountForm, ownership: e.target.value})} className="input-field">
                <option value="">Select...</option>
                <option value="sole">Sole</option>
                <option value="joint">Joint</option>
                <option value="beneficiary">Beneficiary</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#2b2e2a] block mb-1.5">Intended Action</label>
              <select value={accountForm.action} onChange={e => setAccountForm({...accountForm, action: e.target.value})} className="input-field">
                <option value="">Select...</option>
                <option value="close">Close</option>
                <option value="transfer">Transfer</option>
              </select>
            </div>
          </div>
          <button onClick={handleGenerate} className="btn-primary w-full mt-6" disabled={!accountForm.accountNumber || !accountForm.ownership || !accountForm.action}>
            Generate Letter
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <h1 className="text-[#2b2e2a] mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '34px', fontWeight: 400 }}>Notification Letters</h1>
      <p className="text-sm text-[#74786f] mb-6">Generate and send formal death notification letters to institutions that need to be notified.</p>
      {CATEGORIES.filter(cat => INSTITUTIONS.some(i => i.category === cat)).map(cat => (
        <div key={cat} className="mb-6">
          <h2 className="text-xs font-semibold text-[#74786f] uppercase tracking-wider mb-3">{cat}</h2>
          <div className="space-y-2">
            {INSTITUTIONS.filter(i => i.category === cat).map(inst => (
              <div key={inst.name} onClick={() => setSelected(inst)} className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-4 cursor-pointer hover:border-[#a3ad84] transition-colors flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[rgba(168,201,160,0.15)] flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5b7a47" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#2b2e2a]">{inst.name}</p>
                  <p className="text-xs text-[#74786f] truncate">{inst.address}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CAT_COLORS[cat] || 'bg-[#e8e8e3] text-[#555]'}`}>{cat}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="flex justify-end mt-4">
        <Link href="/subscriptions" className="btn-primary">
          Continue to Subscriptions
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </Link>
      </div>
    </div>
  );
}
