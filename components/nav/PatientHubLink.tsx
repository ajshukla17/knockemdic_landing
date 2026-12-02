'use client';

import React from 'react';
import { usePatientAppUrl } from '@/lib/usePatientAppUrl';

interface PatientHubLinkProps {
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

/**
 * External anchor link to the KnockMedic Patient Hub configured in landing/.env.
 */
export function PatientHubLink({
  className,
  onClick,
  children,
}: PatientHubLinkProps) {
  const patientAppUrl = usePatientAppUrl();

  return (
    <a
      href={patientAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={className}
    >
      {children}
    </a>
  );
}
