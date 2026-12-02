import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/footer/Footer';
import { getDoctorPortalUrl, getHospitalPortalUrl } from '@/lib/config';
import {
  ClipboardCheck,
  ShieldCheck,
  Video,
  CheckCircle2,
  Stethoscope,
  Building2,
  ArrowRight,
  ArrowUpRight,
  PhoneCall,
  HeartPulse,
  Sparkles,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Doctors Are Onboarding | KnockMedic Care Network',
  description:
    'Specialists and partner clinics are currently onboarding onto KnockMedic. Explore our verification workflow and apply via the Doctor Partner Portal.',
};

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Practice Application',
    tag: 'Partner Portal',
    description:
      'Doctors and clinics submit their medical specialty, spoken languages, consultation modes, and clinic details through our onboarding portal.',
    icon: ClipboardCheck,
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200/80',
    accentColor: 'text-[#0D5C53]',
    pillClass: 'bg-emerald-50 text-[#0D5C53] border-emerald-200/80',
  },
  {
    step: '02',
    title: 'Credential Verification',
    tag: 'Registry Check',
    description:
      'Every practitioner profile undergoes manual credential review against National Medical Commission (NMC) and State Medical Council records.',
    icon: ShieldCheck,
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-200/80',
    accentColor: 'text-sky-700',
    pillClass: 'bg-sky-50 text-sky-700 border-sky-200/80',
  },
  {
    step: '03',
    title: 'Slots & Fee Calibration',
    tag: 'Care Setup',
    description:
      'Approved doctors configure HD video consultation rooms, in-clinic schedules, and upfront consultation fees with full transparency.',
    icon: Video,
    accentBg: 'bg-violet-50',
    accentBorder: 'border-violet-200/80',
    accentColor: 'text-violet-700',
    pillClass: 'bg-violet-50 text-violet-700 border-violet-200/80',
  },
  {
    step: '04',
    title: 'Live Patient Bookings',
    tag: 'Network Launch',
    description:
      'Verified doctors go live in the public directory with instant slot booking, digital e-prescriptions, and connected lab follow-ups.',
    icon: CheckCircle2,
    accentBg: 'bg-[#E6F4F1]',
    accentBorder: 'border-[#0D5C53]/20',
    accentColor: 'text-[#0D3D2B]',
    pillClass: 'bg-[#0D3D2B] text-white border-[#0D3D2B]',
  },
];

const UPCOMING_SPECIALTIES = [
  'General Physician',
  'Cardiologist',
  'Pediatrician',
  'Dermatologist',
  'Neurologist',
  'Orthopedic',
  'Gynecologist',
  'ENT Specialist',
];

const PIPELINE_STAGES = [
  {
    title: 'Registration & Profile Intake',
    detail: 'Practitioner & clinic onboarding open',
    status: 'Open',
    statusClass: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30',
  },
  {
    title: 'NMC & State Council Review',
    detail: 'Verifying doctor credentials & degrees',
    status: 'Active',
    statusClass: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30',
  },
  {
    title: 'Public Booking Directory',
    detail: 'Launching verified search & booking slots',
    status: 'Upcoming',
    statusClass: 'bg-white/10 text-slate-200 border-white/15',
  },
];

export default function DoctorsPage() {
  const doctorPortalUrl = getDoctorPortalUrl();
  const hospitalPortalUrl = getHospitalPortalUrl();
  const patientAppUrl =
    process.env.NEXT_PUBLIC_PATIENT_APP_URL || 'http://localhost:5173/';

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Hero Onboarding Header */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#E6F4F1]/60 via-[#FAFAFA] to-[#FAFAFA] border-b border-slate-200/80 pt-28 pb-16 sm:pt-32 sm:pb-20">
          <div className="absolute -top-16 left-1/4 w-96 h-96 bg-[#0D5C53]/8 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-20 right-12 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200/90 shadow-xs text-xs font-bold uppercase tracking-wider text-[#0D3D2B]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Doctor Onboarding In Progress</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                  Verified Doctors Are{' '}
                  <span className="text-[#0D5C53]">Currently Onboarding.</span>
                </h1>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                  We are actively onboarding specialists, family physicians, and
                  partner clinics onto KnockMedic. Public doctor listings will open
                  once practitioner credentials, schedules, and consultation fees
                  complete our verification review.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={doctorPortalUrl}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D3D2B] hover:bg-[#092C1F] text-white text-sm font-bold shadow-md shadow-[#0D3D2B]/15 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Stethoscope className="w-4 h-4" />
                    <span>Join as a Doctor</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={patientAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 text-sm font-bold shadow-xs transition"
                  >
                    <span>Open Patient Hub</span>
                    <ArrowRight className="w-4 h-4 text-[#0D5C53]" />
                  </a>
                </div>
              </div>

              {/* Right Onboarding Status Architecture Card */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-gradient-to-br from-[#062B24] via-[#0B3E34] to-[#082E27] text-white p-6 sm:p-7 border border-emerald-900/70 shadow-2xl shadow-emerald-950/15 relative overflow-hidden">
                  <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />

                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-300">
                          <HeartPulse className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-emerald-300/90">
                            Network Rollout
                          </div>
                          <div className="text-sm font-extrabold text-white">
                            Doctor Verification Pipeline
                          </div>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-[11px] font-bold text-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live Intake
                      </span>
                    </div>

                    <div className="space-y-3">
                      {PIPELINE_STAGES.map((stage) => (
                        <div
                          key={stage.title}
                          className="p-3.5 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-bold text-white">
                              {stage.title}
                            </div>
                            <div className="text-[11px] text-emerald-100/70 mt-0.5">
                              {stage.detail}
                            </div>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full border text-[10.5px] font-bold shrink-0 ${stage.statusClass}`}
                          >
                            {stage.status}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-emerald-100/75">
                      <span>Quality-first credential screening</span>
                      <Link
                        href="/"
                        className="font-bold text-emerald-300 hover:text-white transition"
                      >
                        Back to Home &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Premium 4-Stage Doctor Onboarding Process */}
        <section className="py-16 sm:py-20 bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6F4F1] text-[#0D5C53] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#FF5A36]" />
                <span>How We Onboard Doctors</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                A Careful 4-Step Verification Process
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Before any doctor profile appears to patients, every application
                moves through credential verification, schedule calibration, and
                consultation readiness checks.
              </p>
            </div>

            <div className="relative">
              {/* Desktop horizontal connector */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-px bg-gradient-to-r from-emerald-200 via-[#0D5C53]/35 to-emerald-200"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {ONBOARDING_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="group bg-white rounded-3xl p-6 border border-slate-200/85 shadow-sm hover:shadow-xl hover:shadow-emerald-950/[0.06] hover:border-[#0D5C53]/30 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div
                            className={`w-12 h-12 rounded-2xl ${item.accentBg} border ${item.accentBorder} ${item.accentColor} flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="text-3xl font-black text-slate-200 font-mono tracking-tight">
                            {item.step}
                          </span>
                        </div>

                        <div>
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider mb-2.5 ${item.pillClass}`}
                          >
                            {item.tag}
                          </span>
                          <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#0D3D2B] transition-colors">
                            {item.title}
                          </h3>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-[#0D5C53]">
                        <span>Stage {item.step} of 04</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-500/70" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Specialties Onboarding & Action Cards */}
        <section className="pb-20 bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Specialty Tracks Preview */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/85 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-md">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0D5C53]">
                  Departments Opening First
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Specialties Currently in Verification
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Live booking cards will unlock by specialty as practitioner
                  onboarding completes.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {UPCOMING_SPECIALTIES.map((specialty) => (
                  <span
                    key={specialty}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-700"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{specialty}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Dual CTA Split: Patients vs Partner Doctors/Hospitals */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Patient Care Access Card */}
              <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#E6F4F1] text-[#0D5C53] text-[11px] font-bold uppercase tracking-wider">
                    For Patients &amp; Families
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                    Looking for Care Right Now?
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Access your KnockMedic Patient Hub for screening passes and
                    services, or call 108 directly for urgent medical emergencies.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={patientAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D3D2B] hover:bg-[#092C1F] text-white text-xs sm:text-sm font-bold shadow-sm transition"
                  >
                    <span>Go to Patient Hub</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="tel:108"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF5A36]/10 hover:bg-[#FF5A36]/15 text-[#D93B1A] border border-[#FF5A36]/25 text-xs sm:text-sm font-bold transition"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Emergency Call 108</span>
                  </a>
                </div>
              </div>

              {/* Doctor & Hospital Onboarding CTA Card */}
              <div className="bg-gradient-to-br from-[#072E28] via-[#0D4A3F] to-[#08322B] text-white rounded-3xl p-7 sm:p-8 border border-emerald-900/70 shadow-xl flex flex-col justify-between gap-6 relative overflow-hidden">
                <div className="absolute -bottom-12 -right-12 w-44 h-44 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />

                <div className="space-y-3 relative z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                    For Doctors, Labs &amp; Hospitals
                  </span>
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">
                    Onboard Your Practice on KnockMedic
                  </h3>
                  <p className="text-sm text-emerald-100/80 leading-relaxed">
                    Practitioners, clinics, diagnostic labs, and partner hospitals
                    can register and complete credential verification directly in
                    our dedicated partner portals.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 relative z-10">
                  <a
                    href={doctorPortalUrl}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-emerald-50 text-[#0D3D2B] text-xs sm:text-sm font-bold shadow-md transition"
                  >
                    <Stethoscope className="w-4 h-4" />
                    <span>Doctor &amp; Lab Portal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={hospitalPortalUrl}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-bold transition"
                  >
                    <Building2 className="w-4 h-4" />
                    <span>Hospital Portal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
