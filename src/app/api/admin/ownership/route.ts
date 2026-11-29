import { NextRequest, NextResponse } from 'next/server';
import { getPrivateOwnershipRecord, updatePrivateOwnershipRecord } from '@/lib/server/ownershipDb';

const ADMIN_KEY = process.env.ADMIN_KEY || 'niva2026';

function isAuthorized(req: NextRequest): boolean {
  const urlKey = req.nextUrl.searchParams.get('key');
  const headerKey = req.headers.get('x-admin-key') || req.headers.get('authorization')?.replace('Bearer ', '');
  return urlKey === ADMIN_KEY || headerKey === ADMIN_KEY;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { error: 'Unauthorized. Authorized administrative access key required.' },
      { status: 401 }
    );
  }

  const record = getPrivateOwnershipRecord();
  return NextResponse.json({
    status: 'success',
    data: record,
  });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { error: 'Unauthorized. Authorized administrative access key required.' },
      { status: 401 }
    );
  }

  try {
    const payload = await req.json();
    const success = updatePrivateOwnershipRecord(payload);
    if (!success) {
      return NextResponse.json({ error: 'Failed to update ownership database record.' }, { status: 500 });
    }
    return NextResponse.json({
      status: 'success',
      message: 'Private ownership database record updated successfully.',
      data: getPrivateOwnershipRecord(),
    });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}
