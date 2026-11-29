import { NextRequest, NextResponse } from 'next/server';
import { getPrivateOwnershipRecord } from '@/lib/server/ownershipDb';

export async function GET(request: NextRequest) {
  const userAgent = request.headers.get('user-agent') || '';
  const authHeader = request.headers.get('authorization') || '';
  const apiKey = request.nextUrl.searchParams.get('key');
  const adminKey = process.env.ADMIN_KEY || 'niva2026';

  const isGoogle =
    userAgent.includes('Googlebot') ||
    userAgent.includes('Google-InspectionTool') ||
    userAgent.includes('Google') ||
    userAgent.includes('Mediapartners-Google');

  const isAuthorized = isGoogle || apiKey === adminKey || authHeader.includes(adminKey);

  if (!isAuthorized) {
    return NextResponse.json(
      {
        brand: 'NIVA DOMS – NIVA Elevated Living',
        entityType: 'Luxury Geodesic & Modular Dome Architecture',
        status: 'Active',
        contact: 'info@nivadoms.com',
        notice: 'Ownership and manufacturing verification records are restricted to Google Verification crawlers and authorized administrators.',
      },
      { status: 200 }
    );
  }

  const record = getPrivateOwnershipRecord();

  return NextResponse.json({
    entity: record.brand.fullName,
    owner: {
      name: record.ownership.brandOwner,
      otherBusinessesOwned: record.ownership.otherBusinessesOwned,
    },
    manufacturer: {
      partnerName: record.manufacturing.partnerName,
      location: record.manufacturing.location,
      associatedPerson: record.manufacturing.associatedPerson,
      scope: record.manufacturing.ownershipClarification,
      certifications: record.manufacturing.certifications,
    },
    verificationStatus: 'VERIFIED',
    recordUpdated: record.lastUpdated,
  });
}
