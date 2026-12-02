/**
 * Application environment configuration helper
 */

const DEFAULT_DOCTOR_PORTAL_URL = 'https://partners.knockmedic.com';
const DEFAULT_HOSPITAL_PORTAL_URL = 'https://hospital.knockmedic.com';
const DEFAULT_PATIENT_APP_URL = 'http://localhost:5173/';

/**
 * Returns the URL for the Patient Hub app ("Get Started" CTA).
 * Reads NEXT_PUBLIC_PATIENT_APP_URL (with optional VITE_PATIENT_APP_URL fallback).
 */
export function getPatientAppUrl(): string {
  const envUrl =
    process.env.NEXT_PUBLIC_PATIENT_APP_URL?.trim() ||
    process.env.VITE_PATIENT_APP_URL?.trim();

  return envUrl || DEFAULT_PATIENT_APP_URL;
}

/**
 * Returns the URL for the Doctor & Lab Partner portal.
 * Handles missing environment variables safely across dev and production.
 */
export function getDoctorPortalUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_DOCTOR_PORTAL_URL;

  if (!envUrl) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(
        '[KnockMedic Warning]: NEXT_PUBLIC_DOCTOR_PORTAL_URL is not set. Falling back to default:',
        DEFAULT_DOCTOR_PORTAL_URL
      );
    }
    return DEFAULT_DOCTOR_PORTAL_URL;
  }

  return envUrl;
}

/**
 * Returns the URL for the Hospital Partner portal.
 * Handles missing environment variables safely across dev and production.
 */
export function getHospitalPortalUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_HOSPITAL_PORTAL_URL;

  if (!envUrl) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(
        '[KnockMedic Warning]: NEXT_PUBLIC_HOSPITAL_PORTAL_URL is not set. Falling back to default:',
        DEFAULT_HOSPITAL_PORTAL_URL
      );
    }
    return DEFAULT_HOSPITAL_PORTAL_URL;
  }

  return envUrl;
}
