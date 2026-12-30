import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { Utensils, ShieldCheck, Clock, Users, ArrowRight } from "lucide-react";
import { useAppState } from "../../context/AppStateContext";

export function LandingPage() {
  const navigate = useNavigate();
  const { currentUser } = useAppState();

  const handleStart = () => {
    if (currentUser?.role === "ngo") navigate("/ngo/feed");
    else if (currentUser?.role === "admin") navigate("/admin/approvals");
    else navigate("/donor/dashboard");
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-2">
      <div className="space-y-6 text-center pt-4">
        <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl mx-auto flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-950">
          <Utensils className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight text-white">
            Event Leftover Connector
          </h1>
          <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
            College fests, weddings, and seminars throw away fresh food because
            organizers don't know whom to call. We connect surplus food to
            nearby verified NGOs in under 30 seconds.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 py-2">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
            <Clock className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
            <span className="text-[11px] font-medium text-slate-300 block">
              30s Post
            </span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
            <Users className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
            <span className="text-[11px] font-medium text-slate-300 block">
              Verified NGOs
            </span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
            <ShieldCheck className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
            <span className="text-[11px] font-medium text-slate-300 block">
              4-Digit OTP
            </span>
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 text-[11px] text-slate-400 text-left space-y-1">
          <p className="font-semibold text-slate-300">
            Food Safety & Compliance Notice:
          </p>
          <p>
            Strict time limits and AI safety checks prevent expired food
            distribution. NGOs inspect all collections upon pickup.
          </p>
        </div>
      </div>

      <div className="pt-6 space-y-2">
        <Button onClick={handleStart} className="w-full">
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
        <p className="text-[10px] text-center text-slate-500">
          Use the top-right switcher to instantly test Donor, NGO, and Admin
          roles.
        </p>
      </div>
    </div>
  );
}
