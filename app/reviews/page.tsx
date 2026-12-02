import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/footer/Footer';
import {
  HeartPulse,
  Home,
  ShieldCheck,
  Stethoscope,
  Sparkles,
  ArrowRight,
  Quote,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Ideology & Care Standards | KnockMedic',
  description:
    'Read about KnockMedic’s core healthcare ideology — timely emergency support, doorstep preventive care, and transparent medical standards.',
};

export default function ReviewsPage() {
  const principles = [
    {
      label: 'Access & Urgency',
      title: 'Rapid Care, Right There',
      note: 'When someone needs medical help, minutes and clarity matter. Our triage and 108 emergency coordination are built to remove hesitation when every moment counts.',
      footer: 'Built around calm urgent response',
      icon: HeartPulse,
      iconClass: 'bg-rose-50 text-rose-600 border-rose-200/80',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/80',
    },
    {
      label: 'Doorstep Care',
      title: 'Healthcare Without Waiting Rooms',
      note: 'From neighborhood screening camps to home sample pickup and video consults, routine healthcare should fit comfortably around a family’s day.',
      footer: 'Designed for everyday convenience',
      icon: Home,
      iconClass: 'bg-[#E6F4F1] text-[#0D5C53] border-emerald-200/80',
      badgeClass: 'bg-[#E6F4F1] text-[#0D5C53] border-emerald-200/80',
    },
    {
      label: 'Practitioner Ethics',
      title: 'Credential First, Directory Second',
      note: 'Doctors go live only after passing proper NMC and State Medical Council checks — because trust in healthcare must be earned, never simulated.',
      footer: 'Honest clinical verification',
      icon: Stethoscope,
      iconClass: 'bg-sky-50 text-sky-700 border-sky-200/80',
      badgeClass: 'bg-sky-50 text-sky-700 border-sky-200/80',
    },
    {
      label: 'Privacy & Simplicity',
      title: 'Respecting Patients and Their Data',
      note: 'Clear upfront pricing, zero spammy claims, and private health access — every screen on KnockMedic exists to help patients focus on recovery and prevention.',
      footer: 'Clean & patient-first engineering',
      icon: ShieldCheck,
      iconClass: 'bg-violet-50 text-violet-700 border-violet-200/80',
      badgeClass: 'bg-violet-50 text-violet-700 border-violet-200/80',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <div className="bg-gradient-to-b from-[#E6F4F1]/60 via-[#FAFAFA] to-[#FAFAFA] border-b border-slate-200/80 pt-28 pb-14 md:pt-32 md:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white border border-emerald-200/80 text-[#0D5C53] text-xs font-bold uppercase tracking-wider shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#FF5A36]" />
                <span>The KnockMedic Ideology</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                What We Stand For at KnockMedic
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Instead of publishing synthetic ratings or placeholder stories, we
                prefer sharing the principles shaping KnockMedic from day one —
                verified care, rapid access, and doorstep prevention.
              </p>
            </div>
          </div>
        </div>

        {/* Ideology Cards Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-lg transition space-y-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-3 py-1 rounded-full border text-[11px] font-bold ${item.badgeClass}`}
                      >
                        {item.label}
                      </span>
                      <Quote className="w-7 h-7 text-[#0D5C53]/20" />
                    </div>

                    <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                      {item.title}
                    </h2>

                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                      &quot;{item.note}&quot;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center space-x-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.iconClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div>
                      <div className="font-bold text-slate-900 text-sm">
                        KnockMedic Core Principle
                      </div>
                      <div className="text-xs text-slate-500">{item.footer}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-base font-extrabold text-slate-900">
                Explore Our Doctor Onboarding Standards
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                See how practitioners complete Medical Council verification before
                going live on KnockMedic.
              </p>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D3D2B] hover:bg-[#092C1F] text-white text-xs sm:text-sm font-bold shrink-0 transition"
            >
              <span>View Onboarding Process</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
