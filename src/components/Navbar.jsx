import React, { useState } from 'react';
import {
  Droplet,
  Heart,
  MapPin,
  Bell,
  Sun,
  Moon,
  Shield,
  UserCheck,
  Building2,
  Calendar,
  Sparkles,
  ChevronDown,
  AlertTriangle,
  QrCode,
  Globe,
  Award
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TRANSLATIONS } from '../data/translations';

export const Navbar = ({ activeTab, setActiveTab }) => {
  const {
    darkMode,
    setDarkMode,
    lang,
    setLang,
    currentRole,
    switchRole,
    user,
    setAuthModalOpen,
    notifications,
    setActiveSOSModal,
    setActiveDonorCardModal,
    toasts
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [langDropdown, setLangDropdown] = useState(false);
  const [roleDropdown, setRoleDropdown] = useState(false);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const unreadCount = notifications.filter(n => !n.read).length;

  const rolesList = [
    { key: 'donor', label: 'Blood Donor', icon: Heart, badge: 'bg-rose-500' },
    { key: 'patient', label: 'Patient / Family', icon: UserCheck, badge: 'bg-amber-500' },
    { key: 'hospital', label: 'Hospital', icon: Building2, badge: 'bg-blue-500' },
    { key: 'bloodbank', label: 'Blood Bank', icon: Droplet, badge: 'bg-red-600' },
    { key: 'ngo', label: 'NGO / Organizer', icon: Calendar, badge: 'bg-emerald-500' },
    { key: 'admin', label: 'Government Admin', icon: Shield, badge: 'bg-indigo-600' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      {/* Top Banner: Quick Role Switcher for Demo & Testing */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800">
        <div className="flex items-center gap-2 font-medium">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="text-slate-300">Active Mode:</span>
          <span className="bg-rose-600 text-white font-semibold px-2 py-0.5 rounded text-[11px] uppercase tracking-wider">
            {currentRole}
          </span>
          <span className="hidden sm:inline text-slate-400">({user.name})</span>
        </div>

        {/* Quick Role Select Buttons */}
        <div className="flex items-center gap-1 overflow-x-auto py-0.5">
          <span className="text-slate-400 text-[11px] mr-1 hidden md:inline">Switch Role:</span>
          {rolesList.map(r => (
            <button
              key={r.key}
              onClick={() => switchRole(r.key)}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition-all ${
                currentRole === r.key
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Navbar Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-red-500 flex items-center justify-center text-white shadow-md shadow-rose-500/30">
            <Droplet className="w-6 h-6 fill-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 bg-clip-text text-transparent dark:from-rose-400 dark:to-red-400">
                LifeFlow
              </span>
              <span className="bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-rose-200 dark:border-rose-800">
                INDIA
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 hidden sm:block">
              {t.tagline}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'home'
                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setActiveTab('search')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'search'
                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {t.findBlood}
          </button>
          <button
            onClick={() => setActiveTab('map')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'map'
                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {t.liveMap}
          </button>
          <button
            onClick={() => setActiveTab('organ')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'organ'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Organ Pledge
          </button>
          <button
            onClick={() => setActiveTab('camps')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'camps'
                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {t.camps}
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'dashboard'
                ? 'bg-slate-800 text-white dark:bg-rose-600'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>My Dashboard</span>
            <span className="text-[10px] bg-rose-500 text-white px-1.5 py-0.2 rounded-full uppercase">
              {currentRole}
            </span>
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* SOS Emergency Button */}
          <button
            onClick={() => setActiveSOSModal(true)}
            className="sos-button-pulse bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-700 hover:to-rose-800 text-white px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-lg shadow-rose-600/40 transition-transform active:scale-95"
          >
            <AlertTriangle className="w-4 h-4 animate-bounce" />
            <span className="hidden sm:inline">EMERGENCY</span> SOS
          </button>

          {/* QR Card Button (for Donors) */}
          {user.role === 'donor' && (
            <button
              onClick={() => setActiveDonorCardModal(true)}
              title="Digital Donor QR ID"
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              <QrCode className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            </button>
          )}

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setLangDropdown(!langDropdown)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-1"
            >
              <Globe className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-bold uppercase">{lang}</span>
            </button>

            {langDropdown && (
              <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 py-1 text-sm">
                {[
                  { code: 'en', name: 'English' },
                  { code: 'hi', name: 'हिन्दी (Hindi)' },
                  { code: 'bn', name: 'বাংলা (Bengali)' },
                  { code: 'mr', name: 'मराठी (Marathi)' },
                  { code: 'ta', name: 'தமிழ் (Tamil)' },
                ].map(l => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setLangDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 ${
                      lang === l.code ? 'font-bold text-rose-600 dark:text-rose-400' : ''
                    }`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 relative"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 p-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                  <h4 className="font-bold text-sm">Live Alerts & Broadcasts</h4>
                  <span className="text-xs bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 px-2 py-0.5 rounded-full font-medium">
                    {notifications.length} Alerts
                  </span>
                </div>
                <div className="max-h-72 overflow-y-auto space-y-2 mt-2">
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-xl border text-xs ${
                        n.type === 'emergency'
                          ? 'bg-rose-50 border-rose-200 text-rose-950 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-200'
                          : 'bg-slate-50 border-slate-200 text-slate-800 dark:bg-slate-700/40 dark:border-slate-600 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-xs mb-1">
                        <span>{n.title}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{n.time}</span>
                      </div>
                      <p className="text-[11px] opacity-90">{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {/* Login / Auth Button */}
          <button
            onClick={() => setAuthModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold"
          >
            <UserCheck className="w-4 h-4 text-rose-600" />
            <span>Auth Center</span>
          </button>
        </div>
      </div>

      {/* Floating Toast Banners */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm pointer-events-none">
        {toasts.map(t => (
          <div
            key={t.id}
            className={`pointer-events-auto p-3.5 rounded-xl shadow-2xl border text-xs font-semibold flex items-center gap-2 animate-bounce-subtle ${
              t.type === 'error'
                ? 'bg-red-600 text-white border-red-700'
                : t.type === 'success'
                ? 'bg-emerald-600 text-white border-emerald-700'
                : 'bg-slate-900 text-white border-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </header>
  );
};
