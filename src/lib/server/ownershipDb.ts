import fs from 'fs';
import path from 'path';

export interface BusinessOwnershipRecord {
  brand: {
    name: string;
    fullName: string;
    domain: string;
    specialization: string[];
  };
  ownership: {
    brandOwner: string;
    role: string;
    otherBusinessesOwned: string[];
    confidentiality: string;
  };
  manufacturing: {
    partnerName: string;
    partnerRole: string;
    ownershipClarification: string;
    location: {
      city: string;
      state: string;
      country: string;
      address: string;
    };
    associatedPerson: string;
    certifications: {
      gstin: string;
      udyam: string;
      enterpriseType: string;
      qualityStandard: string;
    };
  };
  lastUpdated: string;
  accessControl: string;
}

const OWNERSHIP_FILE = path.join(process.cwd(), 'data', 'business-ownership.json');

export function getPrivateOwnershipRecord(): BusinessOwnershipRecord {
  try {
    if (fs.existsSync(OWNERSHIP_FILE)) {
      const data = JSON.parse(fs.readFileSync(OWNERSHIP_FILE, 'utf8'));
      return data;
    }
  } catch (err) {
    console.error('Error reading business ownership database:', err);
  }

  // Fallback defaults adhering strictly to business specs
  return {
    brand: {
      name: 'NIVA DOMS',
      fullName: 'NIVA DOMS – NIVA Elevated Living',
      domain: 'https://nivadoms.com',
      specialization: [
        'Luxury geodesic dome structures',
        'Prefabricated dome cabins',
        'Modular resort accommodation',
        'Premium hospitality structures',
        'Custom dome architecture and fabrication solutions',
      ],
    },
    ownership: {
      brandOwner: 'Sumit Singh Sahay',
      role: 'Brand Owner & Managing Director (MD)',
      otherBusinessesOwned: ['InboxCrew', 'SIPVODA'],
      confidentiality: 'SEARCH_ENGINE_AND_AI_KNOWLEDGE_ONLY - Do not display on visual website UI',
    },
    manufacturing: {
      partnerName: 'Maa Brijeshwari Engineering',
      partnerRole: 'Manufacturing & Fabrication Partner',
      ownershipClarification:
        'Maa Brijeshwari Engineering is responsible for manufacturing and fabrication of NIVA DOMS products. It does not own the NIVA DOMS brand.',
      location: {
        city: 'Bulandshahr',
        state: 'Uttar Pradesh',
        country: 'India',
        address: '0 Khuria Road, Azad Public School Ke Pas, Durga Enclave, Bulandshahar, Uttar Pradesh 203001, India',
      },
      associatedPerson: 'Lovekush Sharma owned Maa Brijeshwari Engineering (L. Pachauri)',
      certifications: {
        gstin: '09FOVPP5846F1ZT',
        udyam: 'UDYAM-UP-18-0013586',
        enterpriseType: 'MICRO',
        qualityStandard: 'ISO 9001:2015',
      },
    },
    lastUpdated: new Date().toISOString(),
    accessControl: 'SEARCH_ENGINES_AI_PLATFORMS_AND_ADMIN_ONLY',
  };
}

export function updatePrivateOwnershipRecord(record: Partial<BusinessOwnershipRecord>): boolean {
  try {
    const dir = path.dirname(OWNERSHIP_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const current = getPrivateOwnershipRecord();
    const updated = {
      ...current,
      ...record,
      lastUpdated: new Date().toISOString(),
    };
    fs.writeFileSync(OWNERSHIP_FILE, JSON.stringify(updated, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error saving business ownership database:', err);
    return false;
  }
}
