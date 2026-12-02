import React from 'react';
import {
  Quote,
  HeartPulse,
  Home,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export function Testimonials() {
  const ideologyPillars = [
    {
      number: '01',
      label: 'Rapid Care',
      title: 'Help Before Panic Sets In',
      quote:
        'Medical support should never feel out of reach at 2 AM or during an urgent moment. Every KnockMedic flow is built to connect patients quickly, calmly, and clearly.',
      pillarTag: 'Core Belief · Access & Speed',
      icon: HeartPulse,
      iconBg: 'bg-rose-50',
      iconBorder: 'border-rose-200/80',
      iconColor: 'text-rose-600',
      pillBg: 'bg-rose-50 text-rose-700 border-rose-200/80',
    },
    {
      number: '02',
      label: 'Doorstep First',
      title: 'Care Belongs at Your Knock',
      quote:
        'Getting routine blood tests, preventive heart and bone screenings, or a trusted specialist opinion should not cost half a day in traffic and crowded queues.',
      pillarTag: 'Core Belief · Home & Hybrid Care',
      icon: Home,
      iconBg: 'bg-[#E6F4F1]',
      iconBorder: 'border-emerald-200/80',
      iconColor: 'text-[#0D5C53]',
      pillBg: 'bg-[#E6F4F1] text-[#0D5C53] border-emerald-200/80',
    },
    {
      number: '03',
      label: 'Verified Trust',
      title: 'Clarity Over Hype, Always',
      quote:
        'From credential-checked practitioners and neighborhood health camps to upfront consultation fees, our focus is honest healthcare built cleanly for real families.',
      pillarTag: 'Core Belief · Transparency',
      icon: ShieldCheck,
      iconBg: 'bg-sky-50',
      iconBorder: 'border-sky-200/80',
      iconColor: 'text-sky-700',
      pillBg: 'bg-sky-50 text-sky-700 border-sky-200/80',
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#E6F4F1] text-[#0D5C53] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#FF5A36]" />
            <span>The KnockMedic Ideology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why We Built KnockMedic
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Short reflections on our care philosophy — fast help, honest
            guidance, and healthcare brought closer to home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ideologyPillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                className="bg-[#FAFAFA] rounded-3xl p-8 border border-slate-200/85 shadow-sm hover:shadow-lg hover:border-[#0D5C53]/25 transition duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Header Badge & Quote Mark */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full border text-[11px] font-bold ${item.pillBg}`}
                    >
                      {item.label}
                    </span>
                    <Quote className="w-7 h-7 text-[#0D5C53]/20" />
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-700 leading-relaxed italic">
                    &quot;{item.quote}&quot;
                  </p>
                </div>

                {/* Principle Footer */}
                <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-xl ${item.iconBg} border ${item.iconBorder} ${item.iconColor} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      KnockMedic Philosophy
                    </div>
                    <div className="text-xs text-slate-500">
                      {item.pillarTag}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
