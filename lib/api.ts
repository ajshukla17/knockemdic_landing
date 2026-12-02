import { Doctor, DoctorsApiResponse } from './types';

const FALLBACK_PHOTO = '/images/doctor-placeholder.png';

export async function fetchDoctors(limit = 8, specialization?: string): Promise<Doctor[]> {
  const rawUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1').trim().replace(/\/+$/, '');
  const baseUrl = rawUrl.endsWith('/api/v1') ? rawUrl : `${rawUrl}/api/v1`;

  try {
    const queryParams = new URLSearchParams();
    queryParams.append('limit', limit.toString());
    queryParams.append('sort', 'rating');
    if (specialization && specialization !== 'All') {
      queryParams.append('specialization', specialization);
    }

    // Call the unauthenticated public endpoint
    const url = `${baseUrl}/doctors/public?${queryParams.toString()}`;

    const res = await fetch(url, {
      next: { revalidate: 300 }, // ISR 5 min cache
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // 401 Unauthorized should NEVER be masked by fallback data
    if (res.status === 401) {
      console.error('[KnockMedic API Error] Received 401 Unauthorized from public doctors endpoint!');
      throw new Error(`Public doctors endpoint authentication error (${res.status})`);
    }

    if (!res.ok) {
      console.warn(`[KnockMedic API Warning] Public API returned ${res.status}. Returning empty list.`);
      return [];
    }

    const data: DoctorsApiResponse = await res.json();
    if (data && data.data && Array.isArray(data.data.doctors) && data.data.doctors.length > 0) {
      return data.data.doctors.map(normalizeDoctor);
    }

    return [];
  } catch (error) {
    if (error instanceof Error && error.message.includes('401')) {
      throw error;
    }
    console.warn('[KnockMedic API] Express backend unreachable or server error. Returning empty list.', error);
    return [];
  }
}

interface RawDoctor {
  _id?: string;
  id?: string;
  name?: string;
  specialization?: string;
  qualifications?: unknown[];
  experience?: number;
  languages?: string[];
  profilePhoto?: string;
  about?: string;
  clinicName?: string;
  clinicAddress?: {
    city?: string;
    line1?: string;
    address?: string;
  };
  hospitalAffiliations?: string[];
  fees?: {
    clinic?: number;
    video?: number;
  };
  averageRating?: number | string;
  totalReviews?: number | string;
  totalAppointments?: number | string;
  isOnline?: boolean;
  acceptingAppointments?: boolean;
  consultationModes?: {
    clinic?: boolean;
    video?: boolean;
  };
}

function normalizeDoctor(doc: Doctor | RawDoctor): Doctor {
  const d = doc as RawDoctor;

  // Normalize qualifications (strings vs objects)
  let normalizedQuals: string[] = ['MBBS'];
  if (Array.isArray(d.qualifications) && d.qualifications.length > 0) {
    normalizedQuals = d.qualifications
      .map((q: unknown) => {
        if (typeof q === 'string') return q;
        if (q && typeof q === 'object' && 'degree' in q && typeof q.degree === 'string') return q.degree;
        return null;
      })
      .filter(Boolean) as string[];
  }

  return {
    _id: d._id || d.id || Math.random().toString(),
    name: d.name || 'Verified Doctor',
    specialization: d.specialization || 'General Physician',
    qualifications: normalizedQuals.length > 0 ? normalizedQuals : ['MBBS'],
    experience: d.experience ?? 5,
    languages: d.languages || ['English', 'Hindi'],
    profilePhoto: d.profilePhoto || FALLBACK_PHOTO,
    about: d.about || '',
    clinicName: d.clinicName || 'KnockMedic Network Hospital',
    clinicAddress: {
      city: d.clinicAddress?.city || 'India',
      address: d.clinicAddress?.line1 || d.clinicAddress?.address || '',
    },
    fees: {
      clinic: d.fees?.clinic || 500,
      video: d.fees?.video || 400,
    },
    consultationModes: {
      clinic: d.consultationModes?.clinic ?? true,
      video: d.consultationModes?.video ?? true,
    },
    averageRating: d.averageRating != null ? Number(d.averageRating) : 0,
    totalReviews: d.totalReviews != null ? Number(d.totalReviews) : 0,
    totalAppointments: d.totalAppointments != null ? Number(d.totalAppointments) : 0,
    isOnline: Boolean(d.isOnline),
    acceptingAppointments: d.acceptingAppointments ?? true,
  };
}
