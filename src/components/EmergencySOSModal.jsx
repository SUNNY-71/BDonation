import React, { useState } from 'react';
import { X, AlertTriangle, Send, Phone, MapPin, Building, Droplets } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const EmergencySOSModal = () => {
  const { activeSOSModal, setActiveSOSModal, createEmergencyRequest } = useApp();

  const [formData, setFormData] = useState({
    patientName: '',
    bloodGroup: 'O-',
    unitsNeeded: 2,
    hospitalName: '',
    city: 'Patna',
    contactPhone: '',
    urgency: 'CRITICAL',
    reason: ''
  });

  if (!activeSOSModal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    createEmergencyRequest(formData);
    setActiveSOSModal(false);
    setFormData({
      patientName: '',
      bloodGroup: 'O-',
      unitsNeeded: 2,
      hospitalName: '',
      city: 'Patna',
      contactPhone: '',
      urgency: 'CRITICAL',
      reason: ''
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-red-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border-2 border-red-500 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden relative">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 rounded-xl backdrop-blur-md">
              <AlertTriangle className="w-6 h-6 text-white animate-bounce" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg">EMERGENCY SOS BLOOD REQUEST</h3>
              <p className="text-xs text-rose-100">Broadcast instant alert to registered nearby donors</p>
            </div>
          </div>
          <button
            onClick={() => setActiveSOSModal(false)}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Patient Full Name *
              </label>
              <input
                type="text"
                placeholder="e.g. Ramesh Kumar"
                value={formData.patientName}
                onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-red-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Blood Group Required *
              </label>
              <select
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                className="w-full p-2.5 bg-rose-50 dark:bg-rose-950/60 border-2 border-red-500 rounded-xl text-xs font-black text-red-600 dark:text-red-400"
              >
                {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Units Needed *
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={formData.unitsNeeded}
                onChange={(e) => setFormData({ ...formData, unitsNeeded: parseInt(e.target.value) })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Urgency Level
              </label>
              <select
                value={formData.urgency}
                onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-red-600"
              >
                <option value="CRITICAL">🚨 CRITICAL (Immediate Surgery/Trauma)</option>
                <option value="HIGH">⚠️ HIGH (Within 3 Hours)</option>
                <option value="MEDIUM">⏳ MEDIUM (Within 12 Hours)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Hospital Name *
              </label>
              <input
                type="text"
                placeholder="e.g. Paras HMRI / AIIMS"
                value={formData.hospitalName}
                onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                City / Location *
              </label>
              <input
                type="text"
                placeholder="Patna, Bihar"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Contact Phone Number *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.contactPhone}
                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-mono"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Medical Reason (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Road accident trauma, emergency ICU surgery, dengue platelets..."
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs resize-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-extrabold py-3.5 rounded-xl shadow-xl shadow-red-600/40 transition-transform active:scale-98 flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
            >
              <Send className="w-5 h-5" />
              <span>Broadcast Emergency SOS Alert Now</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
