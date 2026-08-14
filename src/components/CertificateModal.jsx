import React from 'react';
import { X, Award, ShieldCheck, Download, Printer, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CertificateModal = () => {
  const { activeCertModal, setActiveCertModal } = useApp();

  if (!activeCertModal) return null;

  const isOrgan = activeCertModal.type === 'organ';
  const certData = activeCertModal.data || {};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={() => setActiveCertModal(null)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Printable Certificate Frame */}
        <div id="printable-certificate" className="p-8 sm:p-12 text-center bg-amber-50/40 dark:bg-slate-900 border-8 border-amber-600/20 relative">
          <div className="border-2 border-amber-600/40 p-6 sm:p-8 rounded-2xl relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
            
            {/* Header Icon */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-amber-600 mx-auto flex items-center justify-center shadow-lg text-white mb-4">
              {isOrgan ? <Heart className="w-8 h-8 fill-white" /> : <Award className="w-8 h-8" />}
            </div>

            <p className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              NATIONAL HEALTH PORTAL INDIA
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              {isOrgan ? 'CERTIFICATE OF ORGAN PLEDGE' : 'CERTIFICATE OF BLOOD DONATION'}
            </h2>

            <p className="text-xs text-slate-500 mt-2 font-serif italic">
              This certificate is proudly presented with highest gratitude to
            </p>

            <h3 className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400 my-4 tracking-tight border-b-2 border-dashed border-rose-300 pb-2 inline-block px-6">
              {certData.donorName || certData.name || 'Rahul Kumar'}
            </h3>

            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
              {isOrgan
                ? `For pledging organs (${(certData.organs || []).join(', ')}) to give the ultimate gift of life under the National Organ & Tissue Transplant Organization (NOTTO) framework.`
                : `For donating blood and selflessly contributing towards saving human lives during critical hospital emergencies.`}
            </p>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <div className="text-left">
                <p className="font-bold text-slate-800 dark:text-slate-200">Date Issued:</p>
                <p>{certData.pledgeDate || new Date().toLocaleDateString()}</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-full border-2 border-amber-500 mx-auto flex items-center justify-center text-[9px] font-extrabold text-amber-600 uppercase tracking-tighter">
                  SEAL OF LIFE
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-slate-800 dark:text-slate-200">Certificate ID:</p>
                <p className="font-mono">{certData.id || 'CERT-2026-9041'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="bg-slate-100 dark:bg-slate-800 p-4 flex gap-3 justify-end">
          <button
            onClick={() => window.print()}
            className="bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> Print Certificate
          </button>
        </div>
      </div>
    </div>
  );
};
