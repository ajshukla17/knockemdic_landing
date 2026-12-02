'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Menu,
  X,
  Stethoscope,
  Building2,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';
import { BRAND_CONFIG } from '@/lib/constants';
import { getDoctorPortalUrl, getHospitalPortalUrl } from '@/lib/config';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const doctorPortalUrl = getDoctorPortalUrl();
  const hospitalPortalUrl = getHospitalPortalUrl();
  const patientAppUrl =
    process.env.NEXT_PUBLIC_PATIENT_APP_URL || 'http://localhost:5173/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#EEF6F5]/95 backdrop-blur-md shadow-sm shadow-emerald-950/[0.05]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          {/* Left: Official Transparent KnockMedic Logo */}
          <Link href="/" className="flex items-center group shrink-0 py-0.5">
            <Image
              src={BRAND_CONFIG.logo.src}
              alt={BRAND_CONFIG.logo.alt}
              width={BRAND_CONFIG.logo.navWidth}
              height={BRAND_CONFIG.logo.navHeight}
              priority
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Center: Partner Portal Switcher */}
          <nav
            aria-label="Partner Portals"
            className="hidden md:inline-flex items-center gap-1 p-1 rounded-full bg-white/75 backdrop-blur-md border border-[#0D5C53]/12 shadow-sm shadow-emerald-950/[0.04]"
          >
            <a
              href={doctorPortalUrl}
              aria-label="Doctor and Lab Partner Portal Login"
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-semibold text-slate-700 hover:text-[#0D3D2B] hover:bg-white hover:shadow-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D3D2B]/30"
            >
              <Stethoscope className="w-3.5 h-3.5 text-[#0D5C53] shrink-0" />
              <span>Doctor &amp; Lab Login</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0D3D2B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>

            <span aria-hidden="true" className="w-px h-4 bg-slate-200/90" />

            <a
              href={hospitalPortalUrl}
              aria-label="Hospital Partner Portal Login"
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-semibold text-slate-700 hover:text-[#0D3D2B] hover:bg-white hover:shadow-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D3D2B]/30"
            >
              <Building2 className="w-3.5 h-3.5 text-[#0D5C53] shrink-0" />
              <span>Hospital Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0D3D2B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          </nav>

          {/* Right: Patient App CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                window.open(patientAppUrl, '_blank', 'noopener,noreferrer')
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D3D2B] hover:bg-[#092C1F] text-white text-sm font-bold shadow-md shadow-[#0D3D2B]/15 hover:shadow-lg hover:shadow-[#0D3D2B]/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D3D2B]/40"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl text-slate-700 bg-slate-100/80 hover:bg-slate-200/70 transition cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200/80 px-4 py-5 shadow-xl">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-1 mb-2.5">
            Partner Portals
          </div>

          <nav aria-label="Mobile Partner Portals" className="grid grid-cols-1 gap-2.5">
            <a
              href={doctorPortalUrl}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-[#E6F4F1]/60 border border-slate-200/80 transition"
              aria-label="Doctor and Lab Partner Portal Login"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E6F4F1] text-[#0D3D2B] flex items-center justify-center shrink-0">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    Doctor &amp; Lab Login
                  </div>
                  <div className="text-xs text-slate-500">
                    Practitioner &amp; lab partner dashboard
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
            </a>

            <a
              href={hospitalPortalUrl}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 hover:bg-[#E6F4F1]/60 border border-slate-200/80 transition"
              aria-label="Hospital Partner Portal Login"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#E6F4F1] text-[#0D3D2B] flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    Hospital Portal
                  </div>
                  <div className="text-xs text-slate-500">
                    Hospital &amp; ER operations hub
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
            </a>
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.open(patientAppUrl, '_blank', 'noopener,noreferrer');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D3D2B] hover:bg-[#092C1F] text-white text-sm font-bold shadow-md transition cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
