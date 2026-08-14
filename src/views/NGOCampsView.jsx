import React from 'react';
import { Calendar, MapPin, Users, Phone, CheckCircle2, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NGOCampsView = () => {
  const { camps, showToast } = useApp();

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-7 h-7 text-rose-600" />
            <span>Blood Donation Camps & Drives</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Community blood donation drives organized by registered NGOs and Red Cross.
          </p>
        </div>

        <button
          onClick={() => showToast('NGO Drive Creation Form opened', 'info')}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow"
        >
          <Plus className="w-4 h-4" />
          <span>Host New Donation Camp</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {camps.map(camp => (
          <div
            key={camp.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-4 relative overflow-hidden"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  {camp.city} Drive
                </span>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white mt-1">
                  {camp.title}
                </h3>
                <p className="text-xs text-slate-500">Organizer: {camp.organizer}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-rose-500" />
                <span><strong>Date & Time:</strong> {camp.date} ({camp.time})</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span><strong>Venue:</strong> {camp.venue}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-rose-500" />
                <span><strong>Registered Volunteers:</strong> {camp.registeredVolunteers} People</span>
              </div>
            </div>

            {/* Target Units Progress */}
            <div className="space-y-1 pt-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-500">Pledged Target Units:</span>
                <span className="text-rose-600">{camp.registeredVolunteers} / {camp.targetUnits} Units</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-rose-600 h-full rounded-full"
                  style={{ width: `${(camp.registeredVolunteers / camp.targetUnits) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex gap-2">
              <button
                onClick={() => showToast(`Registered as Volunteer for ${camp.title}`, 'success')}
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-2.5 rounded-xl text-xs shadow"
              >
                Register to Donate at Camp
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
