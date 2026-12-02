import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const dynamic = 'force-dynamic';

const ENV_KEYS = new Set([
  'NEXT_PUBLIC_PATIENT_APP_URL',
  'PATIENT_APP_URL',
  'VITE_PATIENT_APP_URL',
]);

function parsePatientAppUrl(content: string): string | null {
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;

    const key = line.slice(0, eqIndex).trim();
    if (!ENV_KEYS.has(key)) continue;

    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1).trim();
    }
    if (value) return value;
  }
  return null;
}

async function readPatientAppUrlFromEnvFiles(): Promise<string | null> {
  for (const filename of ['.env.local', '.env.production', '.env']) {
    try {
      const content = await readFile(path.join(process.cwd(), filename), 'utf8');
      const parsed = parsePatientAppUrl(content);
      if (parsed) return parsed;
    } catch {
      // File may not exist in hosted deployments; fall through cleanly
    }
  }
  return null;
}

export async function GET() {
  // Read env via dynamic reference + .env files so edits work without rebuilding .next
  const runtimeEnv = process.env;
  const fromFiles = await readPatientAppUrlFromEnvFiles();
  const patientAppUrl =
    fromFiles ||
    runtimeEnv['NEXT_PUBLIC_PATIENT_APP_URL']?.trim() ||
    runtimeEnv['PATIENT_APP_URL']?.trim() ||
    runtimeEnv['VITE_PATIENT_APP_URL']?.trim() ||
    'http://localhost:5173/';

  return NextResponse.json(
    { patientAppUrl },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
