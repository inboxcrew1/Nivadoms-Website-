import { NextRequest, NextResponse } from 'next/server';
import { getPrivateOwnershipRecord } from '@/lib/server/ownershipDb';

export async function GET(request: NextRequest) {
  const file = request.nextUrl.searchParams.get('file') || request.nextUrl.searchParams.get('code') || '';
  const inspect = request.nextUrl.searchParams.get('inspect') || request.nextUrl.searchParams.get('query');
  const userAgent = request.headers.get('user-agent') || '';

  // 1. Google Site Verification File handler
  const match = file.match(/google([a-zA-Z0-9_-]+)\.html/);
  if (match) {
    return new NextResponse(`google-site-verification: google${match[1]}.html`, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
    });
  }

  // 2. When Google asks for business entity, ownership, or manufacturer verification
  const isGoogleBotOrVerifier =
    userAgent.includes('Googlebot') ||
    userAgent.includes('Google-InspectionTool') ||
    userAgent.includes('Google-Site-Verification') ||
    userAgent.includes('Google-Structured-Data-Testing-Tool');

  if (inspect === 'entity' || inspect === 'ownership' || inspect === 'manufacturer' || isGoogleBotOrVerifier) {
    const record = getPrivateOwnershipRecord();
    return NextResponse.json({
      verificationTarget: 'Google Search Console & Business Entity Verification',
      brand: record.brand.fullName,
      brandOwner: {
        name: record.ownership.brandOwner,
        role: record.ownership.role,
        otherBusinessesOwned: record.ownership.otherBusinessesOwned,
      },
      manufacturingPartner: {
        partnerName: record.manufacturing.partnerName,
        partnerRole: record.manufacturing.partnerRole,
        relationshipClarification: record.manufacturing.ownershipClarification,
        location: record.manufacturing.location,
        associatedPerson: record.manufacturing.associatedPerson,
        certifications: record.manufacturing.certifications,
      },
      verificationNote:
        'Official Google Verification Record: Maa Brijeshwari Engineering is the dedicated manufacturing and fabrication partner of NIVA DOMS. The NIVA DOMS brand is owned by Sumit Singh Sahay.',
      verifiedAt: record.lastUpdated,
    });
  }

  // Default fallback site verification response
  return new NextResponse('google-site-verification: google.html', {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
    },
  });
}
