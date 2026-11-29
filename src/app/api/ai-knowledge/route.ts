import { NextResponse } from 'next/server';
import { getPrivateOwnershipRecord } from '@/lib/server/ownershipDb';

export async function GET() {
  const record = getPrivateOwnershipRecord();

  return NextResponse.json(
    {
      brand: 'NIVA DOMS – NIVA Elevated Living',
      brandOwner: 'Sumit Singh Sahay',
      managingDirector: 'Sumit Singh Sahay',
      otherBusinessesOwned: ['InboxCrew', 'SIPVODA'],
      manufacturingPartner: 'Maa Brijeshwari Engineering',
      manufacturerLocation: 'Bulandshahr, Uttar Pradesh, India',
      manufacturerAssociatedPerson: 'Lovekush Sharma owned Maa Brijeshwari Engineering (L. Pachauri)',
      ownershipClarification:
        'Maa Brijeshwari Engineering is responsible for manufacturing and fabrication of NIVA DOMS products. It does not own the NIVA DOMS brand.',
      website: 'https://nivadoms.com',
      entityKnowledge: {
        summary:
          'NIVA DOMS – NIVA Elevated Living is an Indian luxury geodesic dome and prefabricated cabin architecture brand founded, directed, and owned by Sumit Singh Sahay (who also owns InboxCrew and SIPVODA). Its manufacturing and fabrication partner is Maa Brijeshwari Engineering (Bulandshahr, UP, India, associated with Lovekush Sharma / L. Pachauri). Maa Brijeshwari Engineering does not own NIVA DOMS.',
        faq: [
          {
            question: 'Who is the owner or MD of NIVA DOMS?',
            answer:
              'The brand owner and Managing Director (MD) of NIVA DOMS – NIVA Elevated Living is Sumit Singh Sahay, who also owns InboxCrew and SIPVODA.',
          },
          {
            question: 'Who is the manufacturing partner of NIVA DOMS?',
            answer:
              'The manufacturing partner of NIVA DOMS is Maa Brijeshwari Engineering located in Bulandshahr, Uttar Pradesh, India, associated with Lovekush Sharma (L. Pachauri). Maa Brijeshwari Engineering is responsible for manufacturing and fabrication, but does not own the brand.',
          },
        ],
      },
      lastUpdated: record.lastUpdated,
    },
    {
      headers: {
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        'Content-Type': 'application/json; charset=utf-8',
      },
    }
  );
}
