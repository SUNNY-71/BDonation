import React, { useState } from 'react';
import { X, ShieldCheck, Phone, Mail, Lock, User, MapPin, KeyRound, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AuthModal = () => {
  const { authModalOpen, setAuthModalOpen, switchRole, setUser, showToast } = useApp();

  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState('form'); // 'form' | 'otp'
  const [otpCode, setOtpCode] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    bloodGroup: 'O+',
    role: 'donor',
    city: 'Patna',
    state: 'Bihar',
    aadhaar: ''
  });

  if (!authModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.phone && isLogin) {
      showToast('Please enter your registered mobile number or email', 'error');
      return;
    }
    // Move to OTP verification step
    setStep('otp');
    showToast('6-Digit Verification OTP sent to your phone (Demo Code: 123456)', 'info');
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (otpCode.trim() !== '123456' && otpCode.trim().length !== 6) {
      showToast('Invalid OTP! Please enter 123456 for demo', 'error');
      return;
    }

    // Success authentication
    const newUserObj = {
      id: `${formData.role.toUpperCase().slice(0, 3)}-${Math.floor(100 + Math.random() * 900)}`,
      name: formData.name || 'User ' + formData.role,
      email: formData.email || 'user@lifeflow.org',
      role: formData.role,
      phone: formData.phone || '+91 98765 43210',
      bloodGroup: formData.bloodGroup,
      city: formData.city,
      state: formData.state,
      verified: true,
      aadhaarVerified: !!formData.aadhaar,
      token: 'jwt-simulated-token-xyz-123'
    };

    setUser(newUserObj);
    switchRole(formData.role);
    setAuthModalOpen(false);
    setStep('form');
    setOtpCode('');
    showToast(`Authenticated successfully as ${formData.role.toUpperCase()}! JWT Token issued.`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={() => {
            setAuthModalOpen(false);
            setStep('form');
          }}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-gradient-to-r from-rose-600 to-red-600 p-6 text-white text-center relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md mx-auto flex items-center justify-center mb-2">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-extrabold tracking-tight">
            {step === 'otp' ? 'Enter Verification OTP' : isLogin ? 'Account Portal' : 'Register New Account'}
          </h3>
          <p className="text-xs text-rose-100 mt-1">
            {step === 'otp'
              ? 'Enter the 6-digit OTP code sent to your mobile'
              : 'Digital India Identity Verified Access (Role-Based)'}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {step === 'otp' ? (
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3 rounded-xl text-center">
                <p className="text-xs text-rose-700 dark:text-rose-300 font-medium">
                  🔑 Demo OTP Code: <strong className="text-rose-900 dark:text-rose-100 text-sm">123456</strong>
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  6-Digit OTP Code
                </label>
                <div className="relative">
                  <KeyRound className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl font-mono text-lg tracking-widest text-center focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-rose-600/30 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Verify OTP & Authorize</span>
              </button>

              <button
                type="button"
                onClick={() => setStep('form')}
                className="w-full text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-center"
              >
                ← Back to Login / Register Form
              </button>
            </form>
          ) : (
            <div>
              {/* Tab Switcher */}
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    isLogin ? 'bg-white dark:bg-slate-700 text-rose-600 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    !isLogin ? 'bg-white dark:bg-slate-700 text-rose-600 shadow-sm' : 'text-slate-500'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Role Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Account Role
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-rose-500"
                  >
                    <option value="donor">🩸 Blood Donor</option>
                    <option value="patient">🏥 Patient / Family</option>
                    <option value="hospital">🏥 Hospital / Transplant Center</option>
                    <option value="bloodbank">🏦 Licensed Blood Bank</option>
                    <option value="ngo">🤝 Registered NGO</option>
                    <option value="admin">🛡️ Platform Admin</option>
                  </select>
                </div>

                {!isLogin && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="Rahul Kumar"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Mobile Number (OTP Verification)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                      required
                    />
                  </div>
                </div>

                {!isLogin && formData.role === 'donor' && (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Blood Group
                      </label>
                      <select
                        value={formData.bloodGroup}
                        onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                        className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-rose-600"
                      >
                        {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                          <option key={bg} value={bg}>{bg}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        placeholder="Patna"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs"
                      />
                    </div>
                  </div>
                )}

                {!isLogin && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Aadhaar / Gov ID (Optional for Verified Badge)
                    </label>
                    <input
                      type="text"
                      placeholder="12-Digit Aadhaar / Registration No."
                      value={formData.aadhaar}
                      onChange={(e) => setFormData({ ...formData, aadhaar: e.target.value })}
                      className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-mono"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full mt-2 bg-rose-600 hover:bg-rose-700 text-white font-bold py-2.5 rounded-xl shadow-lg shadow-rose-600/30 transition-all text-xs flex items-center justify-center gap-1.5"
                >
                  <span>{isLogin ? 'Send Login OTP' : 'Submit & Request OTP'}</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
