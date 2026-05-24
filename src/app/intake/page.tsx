'use client';
import { useState, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';

const states = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'];
const relationships = ['Spouse', 'Child', 'Sibling', 'Parent', 'Executor', 'Attorney', 'Other'];

interface UploadedFile {
  name: string;
  size: number;
  status: 'uploading' | 'done' | 'error';
  extractedFields?: Record<string, string>;
}

export default function IntakePage() {
  const router = useRouter();
  const [step, setStep] = useState<'form' | 'upload'>('form');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    fullName: '',
    dob: '',
    deathDate: '',
    state: '',
    relationship: '',
    ssn: '',
  });
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.dob) errs.dob = 'Date of birth is required';
    if (!form.deathDate) errs.deathDate = 'Date of death is required';
    if (!form.state) errs.state = 'State is required';
    if (!form.relationship) errs.relationship = 'Relationship is required';
    if (!form.ssn.trim()) errs.ssn = 'SSN is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) setStep('upload');
  };

  const processFile = useCallback(async (file: File) => {
    const entry: UploadedFile = { name: file.name, size: file.size, status: 'uploading' };
    setFiles(prev => [...prev, entry]);

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/documents', { method: 'POST', body: formData });
      const data = await res.json();
      setFiles(prev => prev.map(f => f.name === file.name ? { ...f, status: 'done', extractedFields: data.fields } : f));
    } catch {
      setFiles(prev => prev.map(f => f.name === file.name ? { ...f, status: 'error' } : f));
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    dropped.forEach(processFile);
  }, [processFile]);

  const handleBrowse = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    selected.forEach(processFile);
  };

  const ssnMask = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 9);
    if (digits.length <= 3) return digits;
    if (digits.length <= 5) return digits.slice(0, 3) + '-' + digits.slice(3);
    return digits.slice(0, 3) + '-' + digits.slice(3, 5) + '-' + digits.slice(5);
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-6">
      <div className="flex items-center gap-2 mb-6">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === 'form' ? 'bg-[#5b7a47] text-white' : 'bg-[#5b7a47] text-white'}`}>
          {step === 'upload' ? '✓' : '1'}
        </div>
        <div className={`h-0.5 w-12 ${step === 'upload' ? 'bg-[#a3ad84]' : 'bg-gray-200'}`} />
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === 'upload' ? 'bg-[#5b7a47] text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
      </div>

      {step === 'form' && (
        <div className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-[#2b2e2a] mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '28px', fontWeight: 400 }}>Tell us about your loved one</h2>
          <p className="text-sm text-[#74786f] mb-6">This helps us personalize the estate settlement process.</p>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#2b2e2a] block mb-1.5">Full name of deceased</label>
              <input type="text" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} className="input-field" placeholder="e.g. Barbara Johnson" />
              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-[#2b2e2a] block mb-1.5">Date of birth</label>
                <input type="date" value={form.dob} onChange={e => setForm({...form, dob: e.target.value})} className="input-field" />
                {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-[#2b2e2a] block mb-1.5">Date of death</label>
                <input type="date" value={form.deathDate} onChange={e => setForm({...form, deathDate: e.target.value})} className="input-field" />
                {errors.deathDate && <p className="text-red-500 text-xs mt-1">{errors.deathDate}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-[#2b2e2a] block mb-1.5">State of residence</label>
                <select value={form.state} onChange={e => setForm({...form, state: e.target.value})} className="input-field">
                  <option value="">Select state...</option>
                  {states.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-[#2b2e2a] block mb-1.5">Your relationship</label>
                <select value={form.relationship} onChange={e => setForm({...form, relationship: e.target.value})} className="input-field">
                  <option value="">Select...</option>
                  {relationships.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                {errors.relationship && <p className="text-red-500 text-xs mt-1">{errors.relationship}</p>}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-[#2b2e2a] block mb-1.5">SSN (deceased)</label>
              <input
                type="text"
                value={form.ssn}
                onChange={e => setForm({...form, ssn: ssnMask(e.target.value)})}
                className="input-field font-mono"
                placeholder="***-**-****"
                maxLength={11}
              />
              {errors.ssn && <p className="text-red-500 text-xs mt-1">{errors.ssn}</p>}
            </div>
          </div>

          <button onClick={handleSubmit} className="btn-primary w-full mt-6">
            Continue to Document Upload
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      )}

      {step === 'upload' && (
        <div className="bg-[#fdfbf6] rounded-2xl border border-[rgba(43,46,42,0.08)] p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-[#2b2e2a] mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '28px', fontWeight: 400 }}>Upload documents</h2>
          <p className="text-sm text-[#74786f] mb-6">Upload key documents like death certificates, wills, or utility bills. We&apos;ll extract the data automatically.</p>

          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
              dragging ? 'border-[#a3ad84] bg-[#f0f2e8]' : 'border-[#d4dcc1] hover:border-[#a3ad84] hover:bg-[#f8f9f4]'
            }`}
          >
            <svg className="mx-auto mb-3 text-[#74786f]" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            <p className="text-sm font-medium text-[#2b2e2a]">Drag & drop files here, or click to browse</p>
            <p className="text-xs text-[#74786f] mt-1">PDF, JPG, PNG — Death certificates, wills, bills</p>
            <input ref={fileInputRef} type="file" className="hidden" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={handleBrowse} />
          </div>

          {files.length > 0 && (
            <div className="mt-4 space-y-2">
              {files.map((f, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-[#faf8f3] border border-[rgba(43,46,42,0.08)]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7d8a5a" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#2b2e2a] truncate">{f.name}</p>
                    <p className="text-xs text-[#74786f]">{(f.size / 1024).toFixed(1)} KB</p>
                  </div>
                  {f.status === 'uploading' && (
                    <div className="w-5 h-5 border-2 border-[#5b7a47] border-t-transparent rounded-full animate-spin" />
                  )}
                  {f.status === 'done' && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5b7a47" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  )}
                  {f.status === 'error' && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button onClick={() => setStep('form')} className="btn-secondary flex-1">Back</button>
            <button onClick={() => router.push('/autofill')} className="btn-primary flex-1">
              Continue to Autofill
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
