import { NextResponse } from 'next/server';

export async function POST() {
  await new Promise(resolve => setTimeout(resolve, 1200));

  return NextResponse.json({
    status: 'processed',
    fields: {
      deceasedName: 'Barbara M. Johnson',
      dateOfBirth: '03/15/1945',
      dateOfDeath: '04/28/2025',
      ssn: '***-**-4829',
      address: '742 Evergreen Terrace, Springfield, IL 62704',
      accountNumber: '4821-7739-0012',
      beneficiary: 'John A. Johnson',
      executor: 'John A. Johnson',
      estateValue: '$284,500',
    },
  });
}
