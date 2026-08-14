import React, { useState } from 'react';
import {
  Search,
  Droplet,
  Heart,
  ShieldCheck,
  AlertTriangle,
  Users,
  Building2,
  Calendar,
  Sparkles,
  ArrowRight,
  MapPin,
  CheckCircle2,
  PhoneCall,
  Activity
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';

export const HomeView = ({ setActiveTab }) => {
  const { lang, emergencyRequests, acceptEmergencyRequest, setActiveSOSModal } = useApp();
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const [searchBg, setSearchBg] = useState('O-');
  const [searchCity, setSearchCity] = useState('Patna');

  const handleQuickSearch = (e) => {
    e.preventDefault();
    setActiveTab('search');
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 rounded-3xl bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900 text-white p-6 sm:p-12 shadow-2xl border border-slate-800">
        {/* Background Glowing Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            <span>Digital India Health Ecosystem</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Every Drop Counts. <br />
            <span className="bg-gradient-to-r from-rose-400 via-red-400 to-amber-300 bg-clip-text text-transparent">
              Every Organ Gives Second Life.
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            India's unified digital platform connecting emergency blood seekers with verified nearby donors, licensed blood banks, hospitals, and NOTTO organ pledge registries.
          </p>

          {/* Quick Search Card in Hero */}
          <div className="bg-white/10 dark:bg-slate-900/80 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border border-white/20 shadow-2xl max-w-2xl mx-auto text-left mt-6">
            <form onSubmit={handleQuickSearch} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  Required Blood Group
                </label>
                <select
                  value={searchBg}
                  onChange={(e) => setSearchBg(e.target.value)}
                  className="w-full p-2.5 bg-slate-900/90 border border-slate-700 rounded-xl text-xs font-bold text-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  City / Location
                </label>
                <input
                  type="text"
                  placeholder="e.g. Patna, Delhi..."
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="w-full p-2.5 bg-slate-900/90 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold p-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-rose-600/40 transition-transform active:scale-95"
                >
                  <Search className="w-4 h-4" />
                  <span>Find Blood Now</span>
                </button>
              </div>
            </form>
          </div>

          {/* Quick CTA Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              onClick={() => setActiveSOSModal(true)}
              className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold px-6 py-3 rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-red-600/40"
            >
              <AlertTriangle className="w-4 h-4 animate-bounce" />
              <span>SEND SOS EMERGENCY REQUEST</span>
            </button>
            <button
              onClick={() => setActiveTab('organ')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-emerald-600/30"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>PLEDGE ORGANS TODAY</span>
            </button>
          </div>
        </div>
      </section>

      {/* Live Stats Ticker Banner */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-rose-200 dark:border-rose-900/40 text-center">
          <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 mx-auto flex items-center justify-center mb-2">
            <Droplet className="w-5 h-5 fill-rose-600" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">14,280+</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Available Units</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/40 text-center">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center mb-2">
            <Heart className="w-5 h-5 fill-emerald-600" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">3,890+</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Pledged Organ Donors</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-blue-200 dark:border-blue-900/40 text-center">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 mx-auto flex items-center justify-center mb-2">
            <Building2 className="w-5 h-5" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">620+</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Verified Hospitals</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-amber-200 dark:border-amber-900/40 text-center">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center mb-2">
            <Activity className="w-5 h-5" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">99.4%</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Emergency Response Rate</p>
        </div>
      </section>

      {/* Active Emergency Requests Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-600 animate-ping"></span>
              <span>Active Emergency Blood Alerts</span>
            </h2>
            <p className="text-xs text-slate-500">Live requests requiring immediate matching donors</p>
          </div>
          <button
            onClick={() => setActiveTab('search')}
            className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1 hover:underline"
          >
            <span>View All Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {emergencyRequests.slice(0, 4).map(req => (
            <div
              key={req.id}
              className="bg-white dark:bg-slate-900 border-2 border-red-200 dark:border-red-950 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="bg-red-600 text-white font-extrabold text-xs px-2.5 py-0.5 rounded-full inline-block mb-1">
                    {req.urgency} EMERGENCY
                  </span>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    Patient: {req.patientName}
                  </h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    <span>{req.hospitalName}, {req.city}</span>
                  </p>
                </div>

                {/* Big Blood Badge */}
                <div className="w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border-2 border-rose-500 flex flex-col items-center justify-center shrink-0">
                  <span className="text-lg font-black text-rose-600 dark:text-rose-400 leading-none">
                    {req.bloodGroup}
                  </span>
                  <span className="text-[9px] font-bold text-rose-500">{req.unitsNeeded} Units</span>
                </div>
              </div>

              {req.reason && (
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700">
                  <strong className="text-slate-800 dark:text-slate-200">Condition:</strong> {req.reason}
                </p>
              )}

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500">
                  Contact: <strong>{req.contactPhone}</strong>
                </span>

                <button
                  onClick={() => acceptEmergencyRequest(req.id)}
                  className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md transition-all active:scale-95"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>I Can Donate Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why LifeFlow in India Section */}
      <section className="bg-slate-100 dark:bg-slate-900/60 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Transforming Blood & Organ Healthcare in India
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Addressing critical shortages in rural areas, emergency road accidents, and organ donation awareness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
              🩸
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Eliminate Blood Shortages</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              India requires 14–15 million blood units annually. LifeFlow connects rural blood banks and donors directly during disasters and complications.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
              🫀
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Organ Donation Awareness</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Educating citizens to dispel myths, streamline digital pledges under NOTTO guidelines, and empower families to save up to 8 lives.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
              ⚡
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Zero-Delay Emergency Alerts</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Instant location-based push & sound broadcasts notify compatible donors within a 10km radius for accident and ICU trauma surgeries.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
