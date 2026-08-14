import React from 'react';
import { UserCheck, AlertTriangle, Phone, CheckCircle2, Clock, MapPin, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PatientDashboard = () => {
  const { emergencyRequests, setActiveSOSModal } = useApp();

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <UserCheck className="w-7 h-7 text-amber-500" />
            <span>Patient & Seeker Dashboard</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track active emergency blood requests, donor acceptances, and hospital status.
          </p>
        </div>

        <button
          onClick={() => setActiveSOSModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-red-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>New Emergency SOS Request</span>
        </button>
      </div>

      {/* Active Blood Requests Tracking Cards */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
          Active Patient Blood Requests ({emergencyRequests.length})
        </h3>

        <div className="space-y-4">
          {emergencyRequests.map(req => (
            <div
              key={req.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    {req.urgency}
                  </span>
                  <h4 className="font-extrabold text-lg text-slate-900 dark:text-white mt-1">
                    Patient: {req.patientName}
                  </h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    <span>{req.hospitalName}, {req.city}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Units Needed</span>
                    <strong className="text-2xl font-black text-rose-600">{req.bloodGroup} ({req.unitsNeeded}u)</strong>
                  </div>
                </div>
              </div>

              {/* Progress Status Bar */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Request Progress Flow:</span>
                <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-bold">
                  <div className="bg-emerald-500 text-white p-2 rounded-xl">1. SOS Submitted</div>
                  <div className="bg-emerald-500 text-white p-2 rounded-xl">2. Donors Notified</div>
                  <div className={`p-2 rounded-xl ${req.respondedDonors.length > 0 ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white animate-pulse'}`}>
                    3. {req.respondedDonors.length > 0 ? 'Donor Matched' : 'Awaiting Donor'}
                  </div>
                  <div className="bg-slate-200 dark:bg-slate-800 text-slate-500 p-2 rounded-xl">4. Fulfilled</div>
                </div>
              </div>

              {/* Responded Donors Log */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h5 className="font-bold text-xs text-slate-800 dark:text-slate-200 mb-2">
                  Matching Donors Responded ({req.respondedDonors.length})
                </h5>

                {req.respondedDonors.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">
                    Broadcast alert active. Donors in {req.city} are reviewing the SOS request.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {req.respondedDonors.map((donId, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-white dark:bg-slate-800 p-2.5 rounded-xl text-xs">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          <span className="font-bold">Rahul Kumar (Donor ID: {donId})</span>
                          <span className="text-emerald-600 font-bold bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded">
                            On the way to hospital
                          </span>
                        </div>
                        <a href="tel:+919876543210" className="bg-rose-600 text-white font-bold px-3 py-1 rounded-lg">
                          Call Donor
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
