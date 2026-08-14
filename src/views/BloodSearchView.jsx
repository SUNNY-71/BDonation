import React, { useState } from 'react';
import { Search, MapPin, Phone, ShieldCheck, Droplet, Building2, Calendar, CheckCircle2, User, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BloodSearchView = () => {
  const { donors, bloodBanks, acceptEmergencyRequest, showToast } = useApp();

  const [selectedBg, setSelectedBg] = useState('All');
  const [selectedCity, setSelectedCity] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all' | 'donors' | 'banks'

  // Filter Donors
  const filteredDonors = donors.filter(d => {
    const bgMatch = selectedBg === 'All' || d.bloodGroup === selectedBg;
    const cityMatch = !selectedCity || d.city.toLowerCase().includes(selectedCity.toLowerCase());
    return bgMatch && cityMatch;
  });

  // Filter Blood Banks
  const filteredBanks = bloodBanks.filter(b => {
    const cityMatch = !selectedCity || b.city.toLowerCase().includes(selectedCity.toLowerCase());
    const stockMatch = selectedBg === 'All' || b.inventory.some(item => item.bloodGroup === selectedBg && item.units > 0);
    return cityMatch && stockMatch;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Search className="w-7 h-7 text-rose-600" />
          <span>Blood & Donor Search Directory</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Search real-time verified blood donors and licensed blood bank inventories across Indian cities.
        </p>
      </div>

      {/* Filter Control Box */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Blood Group Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Select Blood Group
            </label>
            <select
              value={selectedBg}
              onChange={(e) => setSelectedBg(e.target.value)}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-rose-600 focus:ring-2 focus:ring-rose-500"
            >
              <option value="All">All Blood Groups</option>
              {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>

          {/* City / State Input */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              City / State
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="e.g. Patna, Delhi..."
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
              />
            </div>
          </div>

          {/* Directory Filter Type */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Show Directory Type
            </label>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setFilterType('all')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  filterType === 'all' ? 'bg-white dark:bg-slate-700 text-rose-600 shadow-sm' : 'text-slate-500'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterType('donors')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  filterType === 'donors' ? 'bg-white dark:bg-slate-700 text-rose-600 shadow-sm' : 'text-slate-500'
                }`}
              >
                Donors
              </button>
              <button
                onClick={() => setFilterType('banks')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  filterType === 'banks' ? 'bg-white dark:bg-slate-700 text-rose-600 shadow-sm' : 'text-slate-500'
                }`}
              >
                Blood Banks
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="space-y-6">
        {/* Verified Donors Group */}
        {(filterType === 'all' || filterType === 'donors') && (
          <div className="space-y-3">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <User className="w-5 h-5 text-rose-600" />
              <span>Verified Nearby Donors ({filteredDonors.length})</span>
            </h3>

            {filteredDonors.length === 0 ? (
              <p className="text-xs text-slate-500 italic bg-white dark:bg-slate-900 p-6 rounded-2xl text-center border">
                No matching donors found for selected filter. Try searching "Patna" or select "All".
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDonors.map(donor => (
                  <div
                    key={donor.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white font-extrabold text-lg flex items-center justify-center shadow-md shadow-rose-600/30">
                          {donor.bloodGroup}
                        </div>
                        <div>
                          <h4 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                            <span>{donor.name}</span>
                            {donor.verified && (
                              <ShieldCheck className="w-4 h-4 text-emerald-500" title="Verified Identity" />
                            )}
                          </h4>
                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-rose-500" />
                            <span>{donor.city}, {donor.state}</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Status</span>
                        <strong className={donor.availability === 'Available' ? 'text-emerald-600' : 'text-amber-600'}>
                          {donor.availability}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Last Donated</span>
                        <strong>{donor.lastDonationDate}</strong>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <a
                        href={`tel:${donor.phone}`}
                        className="flex-1 bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950 text-slate-800 dark:text-slate-200 text-xs font-bold py-2 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-rose-600" />
                        <span>Call Donor</span>
                      </a>
                      <button
                        onClick={() => showToast(`Emergency Alert sent directly to ${donor.name}`, 'success')}
                        className="flex-1 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-2 rounded-xl shadow-md transition-all"
                      >
                        Request Blood
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Licensed Blood Banks Group */}
        {(filterType === 'all' || filterType === 'banks') && (
          <div className="space-y-3 pt-4">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-red-600" />
              <span>Licensed Blood Bank Inventories ({filteredBanks.length})</span>
            </h3>

            {filteredBanks.length === 0 ? (
              <p className="text-xs text-slate-500 italic bg-white dark:bg-slate-900 p-6 rounded-2xl text-center border">
                No matching blood banks found.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredBanks.map(bank => (
                  <div
                    key={bank.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                          <span>{bank.name}</span>
                          <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            Govt Licensed
                          </span>
                        </h4>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-rose-500" />
                          <span>{bank.address}</span>
                        </p>
                      </div>
                    </div>

                    {/* Stock Badges */}
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                        Live Stock Available:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {bank.inventory.map((item, idx) => (
                          <div
                            key={idx}
                            className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
                              item.bloodGroup === selectedBg
                                ? 'bg-rose-600 text-white border-rose-700 shadow-md'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            <span className="font-extrabold">{item.bloodGroup}</span>
                            <span className="opacity-80">({item.units} Units)</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2 pt-2">
                      <a
                        href={`tel:${bank.contact}`}
                        className="w-full bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-xl shadow flex items-center justify-center gap-1.5"
                      >
                        <Phone className="w-4 h-4 text-rose-400" />
                        <span>Call Blood Bank Hotline ({bank.contact})</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
