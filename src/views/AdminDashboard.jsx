import React, { useState } from 'react';
import { Shield, Sparkles, AlertCircle, CheckCircle2, XCircle, TrendingUp, Users, Building2, Droplet } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminDashboard = () => {
  const { donors, setDonors, showToast } = useApp();

  const [aiPrediction, setAiPrediction] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const runAiDemandPrediction = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAiPrediction({
        highRiskRegion: 'Patna & Northern Bihar',
        predictedDeficitGroup: 'O- Negative & Platelets',
        riskFactor: 'Monsoon Dengue Outbreak Spike',
        recommendedAction: 'Deploy Mega Donation Camps in Patna & Reserve 150 Platelet Units in AIIMS.'
      });
      showToast('AI Predictive Model execution completed with 94% confidence', 'success');
    }, 1200);
  };

  const handleRemoveFakeAccount = (donorId) => {
    setDonors(prev => prev.filter(d => d.id !== donorId));
    showToast(`Account ${donorId} suspended for policy violation`, 'error');
  };

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Shield className="w-7 h-7 text-indigo-600" />
          <span>Government & Platform Admin Control Center</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Ministry of Health Digital Portal • Verification Queues, Fake Account Flags, and AI Insights
        </p>
      </div>

      {/* AI Blood Demand Predictor Engine */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-indigo-900 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/30 border border-indigo-500 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-amber-300 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg flex items-center gap-2">
                <span>AI Blood Demand Shortage Predictor Engine</span>
                <span className="bg-indigo-500/30 text-indigo-300 text-[10px] px-2 py-0.5 rounded border border-indigo-400">
                  ML Model v2.4
                </span>
              </h3>
              <p className="text-xs text-slate-300">
                Predicts regional blood inventory deficits based on weather, festivals, and outbreak trends.
              </p>
            </div>
          </div>

          <button
            onClick={runAiDemandPrediction}
            disabled={analyzing}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/40 transition-all shrink-0"
          >
            <TrendingUp className="w-4 h-4" />
            <span>{analyzing ? 'Running Predictive ML Model...' : 'Run Demand Forecast'}</span>
          </button>
        </div>

        {aiPrediction && (
          <div className="bg-indigo-900/40 border border-indigo-700/60 p-5 rounded-2xl space-y-3 text-xs text-indigo-100">
            <div className="flex justify-between font-bold text-amber-300 text-sm">
              <span>High Risk Shortage Zone: {aiPrediction.highRiskRegion}</span>
              <span>Deficit Group: {aiPrediction.predictedDeficitGroup}</span>
            </div>
            <p><strong>Primary Cause:</strong> {aiPrediction.riskFactor}</p>
            <div className="p-3 bg-indigo-950/80 rounded-xl border border-indigo-600 text-emerald-300 font-bold">
              💡 Recommended Action: {aiPrediction.recommendedAction}
            </div>
          </div>
        )}
      </div>

      {/* Verification & Account Security Queue */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center justify-between">
          <span>Registered Donors & Identity Audit Queue ({donors.length})</span>
          <span className="text-xs font-normal text-slate-500">Fake Account Prevention Protocol</span>
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {donors.map(d => (
            <div key={d.id} className="py-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 font-bold flex items-center justify-center">
                  {d.bloodGroup}
                </div>
                <div>
                  <strong className="block text-slate-900 dark:text-white">{d.name} ({d.id})</strong>
                  <span className="text-slate-500">{d.email} • {d.city}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded">
                  Aadhaar Verified
                </span>
                <button
                  onClick={() => handleRemoveFakeAccount(d.id)}
                  className="bg-red-100 hover:bg-red-200 text-red-700 text-[11px] font-bold px-3 py-1 rounded-lg"
                >
                  Flag / Suspend
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
