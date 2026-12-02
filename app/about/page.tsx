import type { Metadata } from 'next';
import React from 'react';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/footer/Footer';
import { PatientHubLink } from '@/components/nav/PatientHubLink';
import { getDoctorPortalUrl, getHospitalPortalUrl } from '@/lib/config';
import {
  Globe2,
  Route,
  Building2,
  Compass,
  Eye,
  Target,
  HeartHandshake,
  Network,
  Layers,
  Award,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About KnockMedic | Connected Healthcare & Institutional Solutions',
  description:
    'At KnockMedic, we are building an integrated healthcare ecosystem spanning Medical Tourism, Patient Journey Management, Hospital & Clinic Operations, and Healthcare Planning.',
};

const SOLUTIONS = [
  {
    number: '01',
    title: 'Medical Tourism & Patient Facilitation',
    intro:
      'We aim to make healthcare accessible for patients travelling within India and internationally for medical treatment.',
    listHeading: 'Our patient facilitation services include:',
    items: [
      'Assistance in finding suitable hospitals and specialists.',
      'Appointment scheduling and consultation coordination.',
      'Treatment enquiry and second-opinion coordination.',
      'Assistance with travel and accommodation arrangements.',
      "Support throughout the patient's healthcare journey.",
      'Follow-up coordination after treatment.',
    ],
    closingNote:
      "Our goal is to make every patient's healthcare journey smoother, more organised and stress-free.",
    icon: Globe2,
    iconBox: 'bg-sky-50 text-sky-700 border-sky-200/80',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200/80',
    checkColor: 'text-sky-600',
  },
  {
    number: '02',
    title: 'Complete Patient Journey Management',
    intro:
      'We believe patient care goes beyond just booking an appointment. KnockMedic aims to support patients at every stage, from identifying their healthcare needs to finding suitable doctors, diagnostic services and hospitals.',
    listHeading: 'We focus on:',
    items: [
      'Doctor and specialist discovery.',
      'Hospital and clinic connections.',
      'Diagnostic and laboratory service coordination.',
      'Appointment and consultation assistance.',
      'Patient support and follow-up coordination.',
      'Convenient access to healthcare services.',
    ],
    icon: Route,
    iconBox: 'bg-[#E6F4F1] text-[#0D5C53] border-emerald-200/80',
    badgeClass: 'bg-[#E6F4F1] text-[#0D5C53] border-emerald-200/80',
    checkColor: 'text-[#0D5C53]',
  },
  {
    number: '03',
    title: 'Hospital & Clinic Management Solutions',
    intro:
      'We support healthcare institutions in improving their operations, patient experience and administrative efficiency.',
    listHeading: 'Our hospital and clinic management solutions aim to cover:',
    items: [
      'Hospital and clinic operational support.',
      'Patient relationship and experience management.',
      'Appointment and workflow management.',
      'Administrative and operational planning.',
      'Healthcare service coordination.',
      'Process improvement and business development support.',
    ],
    icon: Building2,
    iconBox: 'bg-violet-50 text-violet-700 border-violet-200/80',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200/80',
    checkColor: 'text-violet-600',
  },
  {
    number: '04',
    title: 'Hospital & Clinic Planning and Development',
    intro:
      'We also aim to support individuals, doctors, investors and healthcare entrepreneurs who want to establish or expand healthcare facilities.',
    listHeading: 'Our proposed consultancy and planning services include:',
    items: [
      'Hospital and clinic project planning.',
      'Healthcare business model development.',
      'Infrastructure and space planning coordination.',
      'Operational setup and workflow planning.',
      'Resource and manpower planning.',
      'Growth and expansion strategies.',
    ],
    closingNote:
      'Our objective is to help healthcare entrepreneurs turn their ideas into well-planned healthcare facilities.',
    icon: Compass,
    iconBox: 'bg-amber-50 text-amber-700 border-amber-200/80',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200/80',
    checkColor: 'text-amber-600',
  },
];

const MISSION_COMMITMENTS = [
  'Making healthcare services more accessible and convenient.',
  'Simplifying the complete patient journey.',
  'Connecting patients with suitable healthcare providers.',
  'Promoting medical tourism and coordinated treatment experiences.',
  'Supporting hospitals and clinics in operational excellence.',
  'Helping develop sustainable healthcare facilities.',
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Patient First',
    description: 'Every solution begins with understanding patient needs.',
    icon: HeartHandshake,
    accent: 'bg-rose-50 text-rose-600 border-rose-200/80',
    spanClass: 'md:col-span-6 lg:col-span-4',
  },
  {
    title: 'Connected Healthcare',
    description:
      'Bringing patients, doctors, hospitals, clinics and diagnostic providers closer together.',
    icon: Network,
    accent: 'bg-[#E6F4F1] text-[#0D5C53] border-emerald-200/80',
    spanClass: 'md:col-span-6 lg:col-span-4',
  },
  {
    title: 'End-to-End Facilitation',
    description:
      'Supporting patients across different stages of their healthcare journey.',
    icon: Layers,
    accent: 'bg-sky-50 text-sky-700 border-sky-200/80',
    spanClass: 'md:col-span-12 lg:col-span-4',
  },
  {
    title: 'Operational Excellence',
    description:
      'Helping healthcare institutions improve processes and patient experiences.',
    icon: Award,
    accent: 'bg-violet-50 text-violet-700 border-violet-200/80',
    spanClass: 'md:col-span-6 lg:col-span-6',
  },
  {
    title: 'Growth-Oriented Solutions',
    description:
      'Supporting new and existing healthcare facilities with planning and development solutions.',
    icon: TrendingUp,
    accent: 'bg-amber-50 text-amber-700 border-amber-200/80',
    spanClass: 'md:col-span-6 lg:col-span-6',
  },
];

const ECOSYSTEM_PILLARS = [
  'Medical Tourism',
  'Patient Facilitation',
  'Hospital & Clinic Management',
  'Healthcare Planning',
];

export default function AboutPage() {
  const doctorPortalUrl = getDoctorPortalUrl();
  const hospitalPortalUrl = getHospitalPortalUrl();

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Hero Editorial Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#E6F4F1]/65 via-[#F4F8F6] to-[#FAFAFA] border-b border-slate-200/80 pt-28 pb-16 sm:pt-32 sm:pb-24">
          <div className="absolute top-6 left-1/4 w-96 h-96 bg-[#0D5C53]/8 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-24 right-10 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Narrative Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200/90 shadow-xs text-xs font-bold uppercase tracking-wider text-[#0D3D2B]">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF5A36]" />
                  <span>About KnockMedic</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                  Transforming Healthcare. Connecting People.{' '}
                  <span className="text-[#0D5C53]">
                    Building Better Healthcare Experiences.
                  </span>
                </h1>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  <p className="font-semibold text-slate-800">
                    At KnockMedic, we believe healthcare should be accessible,
                    convenient, transparent and patient-focused.
                  </p>
                  <p>
                    We are building an integrated healthcare solutions platform
                    designed to simplify the patient journey while supporting the
                    growth and efficient management of healthcare institutions.
                  </p>
                  <p>
                    From helping patients find the right healthcare services to
                    facilitating medical tourism, supporting hospital and clinic
                    management, and assisting in healthcare infrastructure
                    planning, our goal is to create a connected healthcare
                    ecosystem.
                  </p>
                  <p>
                    We aim to bridge the gap between patients, doctors,
                    hospitals, clinics and healthcare service providers through
                    technology, coordination and professional healthcare
                    solutions.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <PatientHubLink className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D3D2B] hover:bg-[#092C1F] text-white text-sm font-bold shadow-md shadow-[#0D3D2B]/15 transition-all duration-200 hover:-translate-y-0.5">
                    <span>Explore Patient Hub</span>
                    <ArrowRight className="w-4 h-4" />
                  </PatientHubLink>

                  <a
                    href="#what-we-do"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 text-sm font-bold shadow-xs transition"
                  >
                    <span>Explore Solutions</span>
                  </a>
                </div>
              </div>

              {/* Right Ecosystem Anchor Panel */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-gradient-to-br from-[#062B24] via-[#0B3E34] to-[#082E27] text-white p-7 sm:p-8 border border-emerald-900/70 shadow-2xl shadow-emerald-950/15 relative overflow-hidden">
                  <div className="absolute -top-14 -right-14 w-48 h-48 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-[#FF5A36]/10 blur-2xl pointer-events-none" />

                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Connected Ecosystem</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                        Your Complete Healthcare Solutions Partner
                      </h2>
                      <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                        Uniting patient navigation, cross-border facilitation,
                        hospital operations, and greenfield facility planning under
                        one coordinated roof.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {ECOSYSTEM_PILLARS.map((pillar, idx) => (
                        <div
                          key={pillar}
                          className="p-3.5 rounded-2xl bg-white/[0.07] border border-white/10 space-y-1"
                        >
                          <div className="text-[10px] font-mono font-bold text-emerald-300">
                            0{idx + 1}
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                            {pillar}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-100/80">
                      <span>Patients · Doctors · Hospitals · Clinics</span>
                      <span className="font-bold text-emerald-300">India &amp; Beyond</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What We Do — 4 Core Solution Domains */}
        <section id="what-we-do" className="py-16 sm:py-24 bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6F4F1] text-[#0D5C53] text-xs font-bold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5" />
                <span>What We Do</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Four Integrated Pillars of Care &amp; Advisory
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Coordinated patient care and practical operational solutions for
                healthcare providers, clinics, and entrepreneurs.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {SOLUTIONS.map((sol) => {
                const Icon = sol.icon;
                return (
                  <article
                    key={sol.number}
                    className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/85 shadow-sm hover:shadow-xl hover:shadow-emerald-950/[0.05] hover:border-[#0D5C53]/30 transition-all duration-300 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-4">
                        <div
                          className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${sol.iconBox}`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full border text-[11px] font-bold font-mono ${sol.badgeClass}`}
                        >
                          Pillar {sol.number}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                          {sol.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {sol.intro}
                        </p>
                      </div>

                      <div className="pt-2 space-y-3">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          {sol.listHeading}
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                          {sol.items.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-slate-700 leading-snug"
                            >
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 mt-0.5 ${sol.checkColor}`}
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {sol.closingNote && (
                      <div className="p-4 rounded-2xl bg-[#F4F8F6] border border-emerald-900/[0.08] text-xs font-semibold text-[#0D3D2B] leading-relaxed">
                        {sol.closingNote}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Vision & Mission Split Section */}
        <section className="py-16 sm:py-24 bg-white border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Vision Card */}
              <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#062B24] via-[#0D4A3F] to-[#08322B] text-white p-8 sm:p-10 border border-emerald-900/70 shadow-xl flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -bottom-16 -right-16 w-52 h-52 rounded-full bg-emerald-400/10 blur-2xl pointer-events-none" />

                <div className="space-y-5 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-emerald-300">
                    <Eye className="w-6 h-6" />
                  </div>

                  <div className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                    Our Vision
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                    A Trusted &amp; Connected Healthcare Ecosystem
                  </h2>

                  <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                    To build a trusted and connected healthcare ecosystem where
                    every patient can access the right healthcare services
                    conveniently, and every healthcare institution has the
                    support and solutions needed to grow and deliver better
                    patient experiences.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15 text-xs sm:text-sm font-medium text-emerald-200/95 leading-relaxed relative z-10">
                  We envision becoming a recognised name in healthcare
                  facilitation, medical tourism and healthcare management
                  solutions.
                </div>
              </div>

              {/* Mission Card */}
              <div className="lg:col-span-7 rounded-3xl bg-[#FAFAFA] p-8 sm:p-10 border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#E6F4F1] border border-emerald-200/80 flex items-center justify-center text-[#0D5C53]">
                      <Target className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-[#0D5C53]">
                        Our Mission
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        Simplifying Care &amp; Empowering Providers
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Our mission is to simplify healthcare for patients and
                    empower healthcare providers through integrated solutions,
                    technology and professional coordination.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    We are committed to:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {MISSION_COMMITMENTS.map((commitment) => (
                      <div
                        key={commitment}
                        className="p-3.5 rounded-2xl bg-white border border-slate-200/80 flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0D5C53] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                          {commitment}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose KnockMedic? */}
        <section className="py-16 sm:py-24 bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6F4F1] text-[#0D5C53] text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5 text-[#FF5A36]" />
                <span>Why Choose KnockMedic?</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Built Around Patients, Clinics &amp; Long-Term Trust
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`${item.spanClass} bg-white rounded-3xl p-7 border border-slate-200/85 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between gap-4`}
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${item.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-extrabold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Commitment Closing Banner */}
        <section className="pb-20 bg-[#FAFAFA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-gradient-to-br from-[#062B24] via-[#0B3E34] to-[#072922] text-white p-8 sm:p-12 lg:p-14 border border-emerald-900/70 shadow-2xl relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 left-10 w-64 h-64 rounded-full bg-[#FF5A36]/10 blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-4xl space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                  <HeartHandshake className="w-3.5 h-3.5" />
                  <span>Our Commitment</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  Let&apos;s Build a Better Healthcare Future Together.
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                  <p>
                    At KnockMedic, we see healthcare as more than a service. We
                    see it as a responsibility to connect people with the right
                    care and help healthcare institutions deliver better
                    experiences.
                  </p>
                  <p>
                    Whether you are a patient looking for healthcare assistance,
                    a hospital seeking operational support, a doctor planning to
                    establish a clinic, or an entrepreneur exploring healthcare
                    opportunities, KnockMedic aims to be your trusted healthcare
                    solutions partner.
                  </p>
                </div>

                <div className="pt-2 space-y-2 border-t border-white/15">
                  <p className="text-sm sm:text-base font-bold text-white">
                    KnockMedic – Connecting Healthcare, Simplifying Patient
                    Journeys, Empowering Healthcare Providers.
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-emerald-300">
                    Your Complete Healthcare Solutions Partner
                  </p>
                  <p className="text-xs text-emerald-100/75 tracking-wide font-medium">
                    Medical Tourism &nbsp;|&nbsp; Patient Facilitation &nbsp;|&nbsp;
                    Hospital &amp; Clinic Management &nbsp;|&nbsp; Healthcare Planning
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <PatientHubLink className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-emerald-50 text-[#0D3D2B] text-xs sm:text-sm font-bold shadow-md transition">
                    <span>Open Patient Hub</span>
                    <ArrowRight className="w-4 h-4" />
                  </PatientHubLink>

                  <a
                    href={doctorPortalUrl}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-bold transition"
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
