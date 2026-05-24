import { NextResponse } from 'next/server';

const MOCK_RESULTS = [
  {
    form: { id: 'ssa-10', title: 'SSA-10 — Claim for Lump-Sum Death Payment', agency: 'Social Security Administration', revision: 'Rev. 2023' },
    fields: [
      { id: 'f1', label: 'Name of Deceased', group: 'decedent', type: 'text', required: true, value: 'Barbara M. Johnson', status: 'done', source_doc_id: 'doc1', source_field: 'deceasedName' },
      { id: 'f2', label: 'SSN of Deceased', group: 'decedent', type: 'text', required: true, value: '***-**-4829', status: 'done', source_doc_id: 'doc1', source_field: 'ssn' },
      { id: 'f3', label: 'Date of Birth', group: 'decedent', type: 'date', required: true, value: '03/15/1945', status: 'done', source_doc_id: 'doc1', source_field: 'dateOfBirth' },
      { id: 'f4', label: 'Date of Death', group: 'decedent', type: 'date', required: true, value: '04/28/2025', status: 'done', source_doc_id: 'doc1', source_field: 'dateOfDeath' },
      { id: 'f5', label: 'Claimant Name', group: 'claimant', type: 'text', required: true, value: 'John A. Johnson', status: 'done', source_doc_id: 'doc1', source_field: 'beneficiary' },
      { id: 'f6', label: 'Claimant Relationship', group: 'claimant', type: 'text', required: true, value: 'Son', status: 'review', source_doc_id: null, source_field: null },
      { id: 'f7', label: 'Claimant SSN', group: 'claimant', type: 'text', required: true, value: null, status: 'missing', source_doc_id: null, source_field: null },
      { id: 'f8', label: 'Mailing Address', group: 'claimant', type: 'text', required: true, value: '742 Evergreen Terrace, Springfield, IL 62704', status: 'done', source_doc_id: 'doc1', source_field: 'address' },
    ],
    done: 6, missing: 1, total: 8,
  },
  {
    form: { id: 'irs-1041', title: 'IRS Form 1041 — Income Tax Return for Estates', agency: 'Internal Revenue Service', revision: 'Rev. 2024' },
    fields: [
      { id: 'g1', label: 'Name of Estate', group: 'estate', type: 'text', required: true, value: 'Estate of Barbara M. Johnson', status: 'done', source_doc_id: 'doc1', source_field: 'deceasedName' },
      { id: 'g2', label: 'EIN', group: 'estate', type: 'text', required: true, value: null, status: 'missing', source_doc_id: null, source_field: null },
      { id: 'g3', label: 'Decedent SSN', group: 'estate', type: 'text', required: true, value: '***-**-4829', status: 'done', source_doc_id: 'doc1', source_field: 'ssn' },
      { id: 'g4', label: 'Fiduciary Name', group: 'fiduciary', type: 'text', required: true, value: 'John A. Johnson', status: 'done', source_doc_id: 'doc1', source_field: 'executor' },
      { id: 'g5', label: 'Fiduciary Address', group: 'fiduciary', type: 'text', required: true, value: '742 Evergreen Terrace, Springfield, IL 62704', status: 'done', source_doc_id: 'doc1', source_field: 'address' },
      { id: 'g6', label: 'Date Estate Created', group: 'estate', type: 'date', required: true, value: '04/28/2025', status: 'done', source_doc_id: 'doc1', source_field: 'dateOfDeath' },
      { id: 'g7', label: 'Type of Entity', group: 'estate', type: 'text', required: false, value: 'Decedent\'s Estate', status: 'done', source_doc_id: null, source_field: null },
    ],
    done: 5, missing: 1, total: 7,
  },
  {
    form: { id: 'utility-death', title: 'Utility Death Notification Form', agency: 'Various Utility Providers', revision: 'Standard' },
    fields: [
      { id: 'h1', label: 'Account Holder Name', group: 'account', type: 'text', required: true, value: 'Barbara M. Johnson', status: 'done', source_doc_id: 'doc1', source_field: 'deceasedName' },
      { id: 'h2', label: 'Account Number', group: 'account', type: 'text', required: true, value: '4821-7739-0012', status: 'done', source_doc_id: 'doc1', source_field: 'accountNumber' },
      { id: 'h3', label: 'Service Address', group: 'account', type: 'text', required: true, value: '742 Evergreen Terrace, Springfield, IL 62704', status: 'done', source_doc_id: 'doc1', source_field: 'address' },
      { id: 'h4', label: 'Date of Death', group: 'decedent', type: 'date', required: true, value: '04/28/2025', status: 'done', source_doc_id: 'doc1', source_field: 'dateOfDeath' },
      { id: 'h5', label: 'Requestor Name', group: 'requestor', type: 'text', required: true, value: 'John A. Johnson', status: 'done', source_doc_id: 'doc1', source_field: 'beneficiary' },
      { id: 'h6', label: 'Requested Action', group: 'account', type: 'text', required: true, value: null, status: 'missing', source_doc_id: null, source_field: null },
    ],
    done: 5, missing: 1, total: 6,
  },
];

export async function POST() {
  return NextResponse.json({
    timestamp: new Date().toISOString(),
    documents_processed: ['death_certificate.pdf', 'will_scan.jpg'],
    results: MOCK_RESULTS,
  });
}

export async function GET() {
  return NextResponse.json({
    timestamp: new Date().toISOString(),
    documents_processed: ['death_certificate.pdf', 'will_scan.jpg'],
    results: MOCK_RESULTS,
  });
}
