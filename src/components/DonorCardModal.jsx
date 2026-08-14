import React, { useEffect, useRef } from 'react';
import { X, ShieldCheck, Heart, Download, QrCode, Phone, MapPin, Award } from 'lucide-react';
import QRCode from 'qrcode';
import { useApp } from '../context/AppContext';

export const DonorCardModal = () => {
  const { activeDonorCardModal, setActiveDonorCardModal, user } = useApp();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (activeDonorCardModal && canvasRef.current) {
      const qrData = JSON.stringify({
        id: user.id || 'DON-101',
        name: user.name,
        bloodGroup: user.bloodGroup || 'O-',
        phone: user.phone || '+91 98765 43210',
        city: user.city || 'Patna',
        verified: true
      });

      QRCode.toCanvas(canvasRef.current, qrData, { width: 140, margin: 1 }, (err) => {
        if (err) console.error(err);
      });
    }
  }, [activeDonorCardModal, user]);

  if (!activeDonorCardModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden relative">
        {/* Close */}
        <button
          onClick={() => setActiveDonorCardModal(false)}
          className="absolute top-3 right-3 z-10 p-2 text-slate-400 hover:text-white rounded-full bg-slate-900/40 backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Card Canvas UI */}
        <div className="p-6">
          <div className="bg-gradient-to-br from-rose-600 via-red-600 to-rose-800 text-white p-6 rounded-2xl shadow-xl relative overflow-hidden">
            {/* Background Accent Graphics */}
            <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-xl pointer-events-none"></div>

            <div className="flex items-center justify-between mb-4 border-b border-white/20 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white text-rose-600 flex items-center justify-center font-bold">
                  🩸
                </div>
                <div>
                  <h4 className="font-extrabold text-sm tracking-wide">LIFEFLOW DONOR ID</h4>
                  <p className="text-[10px] text-rose-100">Ministry of Health Registered</p>
                </div>
              </div>
              <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> VERIFIED
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* QR Code Canvas */}
              <div className="bg-white p-2 rounded-xl shadow-md shrink-0">
                <canvas ref={canvasRef} className="w-24 h-24" />
              </div>

              {/* Donor Details */}
              <div className="space-y-1">
                <p className="text-[10px] text-rose-200 uppercase tracking-wider">Donor Name</p>
                <h3 className="font-bold text-base leading-tight">{user.name}</h3>
                
                <div className="flex items-center gap-2 pt-1">
                  <span className="bg-white text-rose-700 font-extrabold text-xs px-2 py-0.5 rounded-md shadow-sm">
                    {user.bloodGroup || 'O-'}
                  </span>
                  <span className="text-[11px] text-rose-100 font-medium">
                    {user.city || 'Patna'}, Bihar
                  </span>
                </div>

                <p className="text-[10px] text-rose-200 pt-1 font-mono">
                  ID: {user.id || 'DON-101'}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] text-rose-100">
              <div className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-300" />
                <span>Total Donations: <strong>{user.totalDonations || 6} Units</strong></span>
              </div>
              <span>Status: <strong className="text-emerald-300">ELIGIBLE</strong></span>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => window.print()}
              className="flex-1 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-xl shadow transition-all flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4 text-rose-400" />
              <span>Download Digital ID</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
