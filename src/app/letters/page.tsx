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
  Financial: 'bg-blue-100 text-blue-700', Insurance: 'bg-purple-100 text-purple-700',
  Utilities: 'bg-red-100 text-red-700', 'Credit Bureaus': 'bg-amber-100 text-amber-700',
  Telecom: 'bg-cyan-100 text-cyan-700', Government: 'bg-green-100 text-green-700',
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
      <div className="max-w-3xl mx-auto">
        <button onClick={() => { setLetter(null); setSelected(null); setAccountForm({ accountNumber: '', ownership: '', action: '' }); }} className="text-sm text-[#3B82F6] hover:underline mb-4 flex items-center gap-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          Back to institutions
        </button>
        <div className="bg-white rounded-xl border border-blue-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Letter Preview — {letter.inst.name}</h2>
            <button onClick={handleDownload} className="btn-primary text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download
            </button>
          </div>
          <div className="bg-gray-50 rounded-lg border p-6 font-mono text-sm leading-relaxed">
            <div className="mb-4">
              <p className="font-bold">{letter.inst.name}</p>
              <p className="text-gray-600">{letter.inst.address}</p>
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
              <p className="text-gray-600">Executor, Estate of Barbara M. Johnson</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (selected) {
    return (
      <div className="max-w-2xl mx-auto">
        <button onClick={() => setSelected(null)} className="text-sm text-[#3B82F6] hover:underline mb-4 flex items-center gap-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          Back to institutions
        </button>
        <div className="bg-white rounded-xl border border-blue-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Account Details — {selected.name}</h2>
          <p className="text-sm text-gray-500 mb-4">Enter the account information for the notification letter.</p>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-1.5">Account Number</label>
              <input type="text" value={accountForm.accountNumber} onChange={e => setAccountForm({...accountForm, accountNumber: e.target.value})} className="input-field" placeholder="e.g. 4821-7739-0012" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-1.5">Ownership Type</label>
              <select value={accountForm.ownership} onChange={e => setAccountForm({...accountForm, ownership: e.target.value})} className="input-field">
                <option value="">Select...</option>
                <option value="sole">Sole</option>
                <option value="joint">Joint</option>
                <option value="beneficiary">Beneficiary</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-1.5">Intended Action</label>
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
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-1">Notification Letters</h1>
      <p className="text-sm text-gray-500 mb-6">Generate and send formal death notification letters to institutions that need to be notified.</p>
      {CATEGORIES.filter(cat => INSTITUTIONS.some(i => i.category === cat)).map(cat => (
        <div key={cat} className="mb-6">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">{cat}</h2>
          <div className="space-y-2">
            {INSTITUTIONS.filter(i => i.category === cat).map(inst => (
              <div key={inst.name} onClick={() => setSelected(inst)} className="bg-white rounded-xl border border-blue-100 p-4 cursor-pointer hover:border-[#3B82F6] transition-colors flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">{inst.name}</p>
                  <p className="text-xs text-gray-500 truncate">{inst.address}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CAT_COLORS[cat] || 'bg-gray-100 text-gray-600'}`}>{cat}</span>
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
