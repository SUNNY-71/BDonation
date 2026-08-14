import React from 'react';
import {
  Heart,
  Droplet,
  Calendar,
  Clock,
  ShieldCheck,
  QrCode,
  Award,
  CheckCircle2,
  AlertTriangle,
  User,
  Activity
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DonorDashboard = () => {
  const { user, setUser, emergencyRequests, acceptEmergencyRequest, setActiveDonorCardModal, setActiveCertModal, showToast } = useApp();

  const toggleAvailability = () => {
    const newStatus = user.availability === 'Available' ? 'Donated Recently' : 'Available';
    setUser(prev => ({ ...prev, availability: newStatus }));
    showToast(`Donor availability status updated to: ${newStatus}`, 'info');
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Profile Header Banner */}
      <div className="bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white text-rose-600 font-black text-2xl flex items-center justify-center shadow-lg">
              {user.bloodGroup || 'O-'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold">{user.name}</h1>
                <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                  VERIFIED DONOR
                </span>
              </div>
              <p className="text-xs text-rose-100 mt-0.5">
                {user.city}, {user.state} • Phone: {user.phone}
              </p>
              <p className="text-[11px] text-rose-200 mt-1 font-mono">
                Donor ID: {user.id || 'DON-101'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveDonorCardModal(true)}
              className="bg-white text-rose-700 hover:bg-rose-50 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md transition-transform active:scale-95"
            >
              <QrCode className="w-4 h-4" />
              <span>Digital QR Donor Card</span>
            </button>

            <button
              onClick={() => setActiveCertModal({ type: 'donation', data: user })}
              className="bg-rose-900/60 hover:bg-rose-900 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 border border-white/30 backdrop-blur-md"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>Donation Certificate</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Availability Toggle */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-bold block">CURRENT AVAILABILITY</span>
            <strong className={`text-lg ${user.availability === 'Available' ? 'text-emerald-600' : 'text-amber-600'}`}>
              {user.availability}
            </strong>
          </div>
          <button
            onClick={toggleAvailability}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              user.availability === 'Available'
                ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
            }`}
          >
            Toggle Status
          </button>
        </div>

        {/* Total Donations */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-bold block">TOTAL DONATIONS</span>
            <strong className="text-2xl font-black text-slate-900 dark:text-white">
              {user.totalDonations || 6} Times
            </strong>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
            <Droplet className="w-5 h-5 fill-rose-600" />
          </div>
        </div>

        {/* Organ Pledge Status */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-bold block">ORGAN PLEDGE STATUS</span>
            <strong className="text-sm font-bold text-emerald-600">
              {user.organPledged ? 'REGISTERED ORGAN DONOR' : 'NOT PLEDGED YET'}
            </strong>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <Heart className="w-5 h-5 fill-emerald-600" />
          </div>
        </div>
      </div>

      {/* Emergency Requests Needing Action */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <span>Emergency Blood Requests Near You</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {emergencyRequests.map(req => (
            <div
              key={req.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {req.urgency}
                  </span>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white mt-1">
                    Patient: {req.patientName}
                  </h4>
                  <p className="text-xs text-slate-500">{req.hospitalName}, {req.city}</p>
                </div>
                <span className="text-xl font-black text-rose-600">{req.bloodGroup}</span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-mono">Req ID: {req.id}</span>
                <button
                  onClick={() => acceptEmergencyRequest(req.id)}
                  className="bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold shadow"
                >
                  Accept & Respond
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
