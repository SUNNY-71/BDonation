import React, { useState } from 'react';
import { Droplet, Plus, Minus, Calendar, ShieldCheck, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BloodBankDashboard = () => {
  const { bloodBanks, updateBloodStock } = useApp();

  const myBank = bloodBanks[0]; // Patna Red Cross default

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Droplet className="w-7 h-7 text-red-600 fill-red-600" />
          <span>Blood Bank Inventory Management</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {myBank.name} • {myBank.city}, Bihar • Govt License Verified
        </p>
      </div>

      {/* Stock Table Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
          Real-Time Blood Component Inventory
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {myBank.inventory.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-rose-600">{item.bloodGroup}</span>
                <span className="text-[10px] bg-slate-200 dark:bg-slate-700 font-bold px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">
                  {item.component}
                </span>
              </div>

              <div>
                <span className="text-xs text-slate-400 block">Stock Available</span>
                <strong className="text-2xl font-black text-slate-900 dark:text-white">
                  {item.units} Units
                </strong>
              </div>

              <p className="text-[10px] text-slate-500 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-amber-500" />
                <span>Expiry: {item.expiryDate}</span>
              </p>

              {/* Adjust Quantity Buttons */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => updateBloodStock(myBank.id, item.bloodGroup, -1, item.component)}
                  className="flex-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-900 dark:text-white p-1 rounded-lg text-xs font-bold flex items-center justify-center"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => updateBloodStock(myBank.id, item.bloodGroup, 1, item.component)}
                  className="flex-1 bg-rose-600 hover:bg-rose-700 text-white p-1 rounded-lg text-xs font-bold flex items-center justify-center"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
