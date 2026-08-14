import React, { useState } from 'react';
import { Heart, ShieldCheck, HelpCircle, CheckCircle2, ChevronDown, ChevronUp, FileText, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FAQS_ORGAN_DONATION } from '../data/mockData';

export const OrganDonationView = () => {
  const { registerOrganPledge, user } = useApp();

  const [selectedOrgans, setSelectedOrgans] = useState(['Kidneys', 'Corneas']);
  const [formData, setFormData] = useState({
    donorName: user.name || 'Rahul Kumar',
    email: user.email || 'rahul.kumar@gmail.com',
    phone: user.phone || '+91 98765 43210',
    bloodGroup: user.bloodGroup || 'O-',
    city: user.city || 'Patna',
    witnessName: '',
    witnessPhone: '',
    consentLegal: false
  });

  const [openFaq, setOpenFaq] = useState(0);

  const organList = [
    { id: 'Kidneys', label: 'Kidneys (Saves 2 lives)' },
    { id: 'Corneas', label: 'Corneas / Eyes (Restores vision for 2 people)' },
    { id: 'Liver', label: 'Liver (Saves 1 life)' },
    { id: 'Heart', label: 'Heart (Saves 1 life)' },
    { id: 'Lungs', label: 'Lungs (Saves 2 lives)' },
    { id: 'Pancreas', label: 'Pancreas (Saves 1 life)' },
    { id: 'Tissues', label: 'Skin & Bone Tissues (Transforms 50+ lives)' },
  ];

  const handleToggleOrgan = (organId) => {
    if (selectedOrgans.includes(organId)) {
      setSelectedOrgans(selectedOrgans.filter(o => o !== organId));
    } else {
      setSelectedOrgans([...selectedOrgans, organId]);
    }
  };

  const handleSubmitPledge = (e) => {
    e.preventDefault();
    if (selectedOrgans.length === 0) {
      alert('Please select at least one organ or tissue to pledge.');
      return;
    }
    if (!formData.consentLegal) {
      alert('Please accept the legal consent statement.');
      return;
    }
    registerOrganPledge({
      ...formData,
      organs: selectedOrgans
    });
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800 text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Heart className="w-4 h-4 fill-white" />
            <span>NOTTO National Organ Transplant Guidelines</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black">
            Pledge Your Organs. Leave a Legacy of Life.
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
            One organ donor can save up to 8 lives and enhance 50 more. Pledge your consent today and receive your official digital donor card.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Pledge Registration Form (Left Col - 7 Cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              <span>Digital Organ Donor Pledge Form</span>
            </h2>
            <p className="text-xs text-slate-500">Transplantation of Human Organs Act (India) Compliant</p>
          </div>

          <form onSubmit={handleSubmitPledge} className="space-y-5">
            {/* Organ Checklist Selection */}
            <div>
              <label className="block text-xs font-extrabold text-slate-800 dark:text-slate-200 mb-2">
                Select Organs & Tissues You Wish to Pledge *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {organList.map(item => {
                  const isChecked = selectedOrgans.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleToggleOrgan(item.id)}
                      className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center gap-2 ${
                        isChecked
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded flex items-center justify-center text-white ${isChecked ? 'bg-emerald-600' : 'border border-slate-400'}`}>
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Donor Personal Information */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.donorName}
                  onChange={(e) => setFormData({ ...formData, donorName: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Blood Group
                </label>
                <input
                  type="text"
                  value={formData.bloodGroup}
                  onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-bold text-rose-600"
                />
              </div>
            </div>

            {/* Witness Information */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Family Witness Name (Next of Kin) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Spouse / Father / Mother"
                  value={formData.witnessName}
                  onChange={(e) => setFormData({ ...formData, witnessName: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Witness Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="+91 94310 00000"
                  value={formData.witnessPhone}
                  onChange={(e) => setFormData({ ...formData, witnessPhone: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl text-xs font-mono"
                  required
                />
              </div>
            </div>

            {/* Legal Consent Checkbox */}
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800 flex items-start gap-3">
              <input
                type="checkbox"
                id="legalConsent"
                checked={formData.consentLegal}
                onChange={(e) => setFormData({ ...formData, consentLegal: e.target.checked })}
                className="mt-1 w-4 h-4 text-emerald-600 rounded"
              />
              <label htmlFor="legalConsent" className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                I hereby solemnly pledge my organs/tissues upon my death for therapeutic purposes to save human lives. I confirm that I have informed my family members.
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl shadow-lg shadow-emerald-600/30 transition-all uppercase tracking-wider text-xs flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Submit Pledge & Download Certificate</span>
            </button>
          </form>
        </div>

        {/* Myths vs Facts Accordion (Right Col - 5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-500" />
              <span>Organ Donation FAQs & Myths</span>
            </h3>

            <div className="space-y-3">
              {FAQS_ORGAN_DONATION.map((faq, idx) => (
                <div
                  key={idx}
                  className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-3.5 bg-slate-50 dark:bg-slate-800/60 text-left font-bold text-xs text-slate-800 dark:text-slate-200 flex justify-between items-center"
                  >
                    <span>{faq.q}</span>
                    {openFaq === idx ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {openFaq === idx && (
                    <div className="p-3.5 bg-white dark:bg-slate-900 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* NOTTO Helpline Card */}
          <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-lg space-y-2">
            <h4 className="font-extrabold text-sm text-emerald-400">NOTTO Toll-Free National Helpline</h4>
            <p className="text-xs text-slate-300">National Organ and Tissue Transplant Organization</p>
            <div className="pt-2 flex items-center gap-2 text-lg font-black font-mono text-amber-300">
              <Phone className="w-5 h-5 text-emerald-400" />
              <span>1800-11-4770</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
