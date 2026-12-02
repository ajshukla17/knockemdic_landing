'use client';

import { useEffect, useState } from 'react';
import { getPatientAppUrl } from './config';

/**
 * Resolves the Patient Hub URL using build-time defaults and syncs with /api/config
 * so changes in landing/.env apply without needing a full client rebuild.
 */
export function usePatientAppUrl(): string {
  const [url, setUrl] = useState(getPatientAppUrl);

  useEffect(() => {
    let active = true;
    fetch('/api/config', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (
          active &&
          typeof data?.patientAppUrl === 'string' &&
          data.patientAppUrl.trim()
        ) {
          setUrl(data.patientAppUrl.trim());
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return url;
}
