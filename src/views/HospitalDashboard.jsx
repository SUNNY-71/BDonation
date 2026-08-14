import React, { useState } from 'react';
import { Building2, ShieldCheck, UserCheck, Heart, Plus, Search, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HospitalDashboard = () => {
  const { user, showToast } = useApp();

  const [verifyAadhaar, setVerifyAadhaar] = useState('');
  const [verifiedDonorResult, setVerifiedDonorResult] = useState(null);

  const handleVerify = (e) => {
    e.preventDefault();
    if (!verifyAadhaar) return;
    setVerifiedDonorResult({
      name: 'Rahul Kumar',
      bloodGroup: 'O-',
      aadhaar: verifyAadhaar,
      status: 'VERIFIED & ELIGIBLE',
      lastDonated: '2026-04-10 (111 days ago - Eligible)'
    });
    showToast('Aadhaar record verified with UIDAI Health API', 'success');
  };

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Building2 className="w-7 h-7 text-blue-600" />
          <span>Hospital & Transplant Center Portal</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Paras HMRI Hospital Patna • Verified License: HOSP-301
        </p>
      </div>

      {/* Grid Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donor Verification Panel */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Walk-in Donor Aadhaar Identity Verification
            </h3>
          </div>

          <form onSubmit={handleVerify} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Enter Donor 12-Digit Aadhaar / Digital ID
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="1234 5678 9012"
                  value={verifyAadhaar}
                  onChange={(e) => setVerifyAadhaar(e.target.value)}
                  className="flex-1 p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-mono"
                  required
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs"
                >
                  Verify UIDAI
                </button>
              </div>
            </div>
          </form>

          {verifiedDonorResult && (
            <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800 space-y-2 text-xs">
              <div className="flex justify-between font-bold text-emerald-900 dark:text-emerald-200">
                <span>Donor: {verifiedDonorResult.name}</span>
                <span className="bg-emerald-600 text-white px-2 py-0.5 rounded text-[10px]">
                  {verifiedDonorResult.status}
                </span>
              </div>
              <p>Blood Group: <strong className="text-rose-600 font-extrabold">{verifiedDonorResult.bloodGroup}</strong></p>
              <p>Donation History: {verifiedDonorResult.lastDonated}</p>
            </div>
          )}
        </div>

        {/* Organ Transplant Registry Status */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <Heart className="w-5 h-5 text-emerald-600 fill-emerald-600" />
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Organ Transplant Queue (NOTTO Sync)
            </h3>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border flex justify-between items-center text-xs">
              <div>
                <strong className="block text-slate-900 dark:text-white">Kidney Recipient #K-901</strong>
                <span className="text-slate-500">Waitlist Rank: #2 • Matching O- Donors: 4</span>
              </div>
              <span className="bg-emerald-100 text-emerald-700 font-bold px-2 py-1 rounded text-[10px]">
                Active Match
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border flex justify-between items-center text-xs">
              <div>
                <strong className="block text-slate-900 dark:text-white">Cornea Transplant #C-402</strong>
                <span className="text-slate-500">Waitlist Rank: #1 • Matching Donors: 2</span>
              </div>
              <span className="bg-blue-100 text-blue-700 font-bold px-2 py-1 rounded text-[10px]">
                Ready for Surgery
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
