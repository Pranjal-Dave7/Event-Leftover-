import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import {
  Utensils,
  ShieldCheck,
  Clock,
  Users,
  ArrowRight,
  Sparkles,
  MapPin,
  KeyRound,
  HeartHandshake
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

const steps = [
  { icon: Utensils, title: 'Post surplus', text: 'Donors list leftover food with time & storage details in under 30 seconds.' },
  { icon: MapPin, title: 'NGOs nearby claim', text: 'Verified teams see live listings on the feed and map, sorted by urgency.' },
  { icon: KeyRound, title: 'Verify & collect', text: 'A 4-digit OTP confirms the handover at the gate — no guesswork.' }
];

export function LandingPage() {
  const navigate = useNavigate();
  const { currentUser } = useAppState();

  const handleStart = () => {
    if (!currentUser) navigate('/login');
    else if (currentUser.role === 'donor') navigate('/donor/dashboard');
    else if (currentUser.role === 'ngo') navigate('/ngo/feed');
    else if (currentUser.role === 'admin') navigate('/admin/approvals');
  };

  return (
    <div className="space-y-6 pb-4">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-emerald-500/20 hero-glow p-6 sm:p-8 md:p-10">
        <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="relative grid md:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
          <div className="space-y-5">
            <Badge variant="success" dot>
              <Sparkles className="w-3 h-3" />
              Food rescue, made simple
            </Badge>

            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-ink leading-[1.15]">
                Good food shouldn&apos;t{' '}
                <span className="bg-gradient-to-r from-emerald-300 to-teal-400 bg-clip-text text-transparent">
                  go to waste.
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
                College fests, weddings, and seminars throw away fresh food because organizers
                don&apos;t know whom to call. Connect surplus meals to verified NGOs nearby in seconds.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button onClick={handleStart} size="lg" fullWidth={false} className="px-6">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Button>
              <span className="text-[11px] text-slate-500">
                Use the header switcher to preview any role
              </span>
            </div>
          </div>

          {/* Illustration / steps card */}
          <div className="rounded-2xl bg-surface/80 border border-hairline p-4 sm:p-5 space-y-3 shadow-xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
              How a pickup works
            </p>
            {steps.map(({ icon: Icon, title, text }, idx) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-emerald-400">0{idx + 1}</span>
                    <h3 className="text-xs font-bold text-ink">{title}</h3>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { icon: Clock, label: '30s Post', text: 'List surplus before it spoils' },
          { icon: Users, label: 'Verified NGOs', text: 'Approved local rescue teams' },
          { icon: ShieldCheck, label: '4-Digit OTP', text: 'Accountable handover every time' }
        ].map(({ icon: Icon, label, text }) => (
          <div
            key={label}
            className="surface-panel rounded-2xl p-4 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-ink">{label}</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">{text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Safety notice */}
      <section className="rounded-2xl border border-sky-500/20 bg-sky-500/[0.06] p-4 flex items-start gap-3">
        <HeartHandshake className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-xs font-bold text-sky-200">Food Safety &amp; Compliance</p>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Strict time-and-storage limits and AI-assisted checks help prevent unsafe food from
            being listed. NGOs always inspect collections on arrival.
          </p>
        </div>
      </section>
    </div>
  );
}
