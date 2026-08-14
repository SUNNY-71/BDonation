import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_DONORS,
  INITIAL_BLOOD_BANKS,
  INITIAL_HOSPITALS,
  INITIAL_EMERGENCY_REQUESTS,
  INITIAL_CAMPS
} from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('lifeflow_theme') === 'dark';
  });

  // Language state: en (English), hi (Hindi), bn (Bengali), mr (Marathi), ta (Tamil)
  const [lang, setLang] = useState('en');

  // Current active logged-in user & role
  // Default role: 'donor'
  const [currentRole, setCurrentRole] = useState('donor');
  const [user, setUser] = useState({
    id: 'DON-101',
    name: 'Rahul Kumar',
    email: 'rahul.kumar@gmail.com',
    role: 'donor',
    bloodGroup: 'O-',
    phone: '+91 98765 43210',
    city: 'Patna',
    state: 'Bihar',
    verified: true,
    aadhaarVerified: true,
    lastDonationDate: '2026-04-10',
    totalDonations: 6,
    availability: 'Available',
    organPledged: true,
    pledgedOrgans: ['Kidneys', 'Corneas']
  });

  // Auth modal state
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // App Master States
  const [donors, setDonors] = useState(INITIAL_DONORS);
  const [bloodBanks, setBloodBanks] = useState(INITIAL_BLOOD_BANKS);
  const [hospitals, setHospitals] = useState(INITIAL_HOSPITALS);
  const [emergencyRequests, setEmergencyRequests] = useState(INITIAL_EMERGENCY_REQUESTS);
  const [camps, setCamps] = useState(INITIAL_CAMPS);

  // Organ Pledges list
  const [organPledges, setOrganPledges] = useState([
    {
      id: 'ORG-801',
      donorName: 'Rahul Kumar',
      email: 'rahul.kumar@gmail.com',
      phone: '+91 98765 43210',
      bloodGroup: 'O-',
      city: 'Patna',
      organs: ['Kidneys', 'Corneas'],
      pledgeDate: '2026-04-12',
      witnessName: 'Sanjay Kumar (Father)',
      witnessPhone: '+91 94311 00000'
    }
  ]);

  // Active Toast Notifications
  const [toasts, setToasts] = useState([]);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: '🚨 Emergency O- Blood Needed in Patna',
      message: 'Sunita Devi requires 3 units O- at Paras HMRI Hospital urgently.',
      time: '10 mins ago',
      type: 'emergency',
      read: false
    },
    {
      id: 2,
      title: '🩸 Upcoming Blood Drive in Patna',
      message: 'Mega Monsoon Blood Drive at Gandhi Maidan on Aug 5.',
      time: '1 hour ago',
      type: 'camp',
      read: true
    }
  ]);

  // Active Modals
  const [activeSOSModal, setActiveSOSModal] = useState(false);
  const [activeDonorCardModal, setActiveDonorCardModal] = useState(false);
  const [activeCertModal, setActiveCertModal] = useState(null); // { type: 'donation' | 'organ', data }

  // Theme Sync
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('lifeflow_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('lifeflow_theme', 'light');
    }
  }, [darkMode]);

  // Toast Trigger Helper
  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Role Switcher Helper
  const switchRole = (newRole) => {
    setCurrentRole(newRole);
    if (newRole === 'donor') {
      setUser(donors[0]);
    } else if (newRole === 'patient') {
      setUser({
        id: 'PAT-001',
        name: 'Sunita Devi (Family)',
        email: 'sunita.family@gmail.com',
        role: 'patient',
        phone: '+91 98760 11223',
        city: 'Patna',
        state: 'Bihar'
      });
    } else if (newRole === 'hospital') {
      setUser({
        id: 'HOSP-301',
        name: 'Paras HMRI Hospital Admin',
        email: 'admin@parashospital.com',
        role: 'hospital',
        city: 'Patna',
        verified: true
      });
    } else if (newRole === 'bloodbank') {
      setUser({
        id: 'BB-201',
        name: 'Red Cross Patna Director',
        email: 'director@redcrosspatna.org',
        role: 'bloodbank',
        city: 'Patna',
        verified: true
      });
    } else if (newRole === 'ngo') {
      setUser({
        id: 'NGO-401',
        name: 'Lions Club Patna Chapter',
        email: 'contact@lionspatna.org',
        role: 'ngo',
        city: 'Patna'
      });
    } else if (newRole === 'admin') {
      setUser({
        id: 'ADM-001',
        name: 'National Health Portal Admin',
        email: 'admin@lifeflow.gov.in',
        role: 'admin',
        city: 'New Delhi'
      });
    }
    showToast(`Switched view to ${newRole.toUpperCase()} Dashboard`, 'success');
  };

  // Add Emergency Request
  const createEmergencyRequest = (reqData) => {
    const newReq = {
      id: `REQ-${Math.floor(100 + Math.random() * 900)}`,
      ...reqData,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      respondedDonors: []
    };
    setEmergencyRequests(prev => [newReq, ...prev]);

    // Send Broadcast notification
    const alertNote = {
      id: Date.now(),
      title: `🚨 EMERGENCY ${reqData.bloodGroup} BLOOD NEEDED!`,
      message: `${reqData.patientName} needs ${reqData.unitsNeeded} units at ${reqData.hospitalName}, ${reqData.city}.`,
      time: 'Just now',
      type: 'emergency',
      read: false
    };
    setNotifications(prev => [alertNote, ...prev]);
    showToast(`ALERT SENT: Urgent ${reqData.bloodGroup} blood request broadcasted to donors in ${reqData.city}!`, 'error');
  };

  // Accept Emergency Request (Donor action)
  const acceptEmergencyRequest = (requestId) => {
    setEmergencyRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          respondedDonors: [...new Set([...req.respondedDonors, user.id])]
        };
      }
      return req;
    }));
    showToast('Thank you! Hospital & Patient family have been notified of your response.', 'success');
  };

  // Add Organ Pledge
  const registerOrganPledge = (pledgeData) => {
    const newPledge = {
      id: `ORG-${Math.floor(100 + Math.random() * 900)}`,
      ...pledgeData,
      pledgeDate: new Date().toISOString().split('T')[0]
    };
    setOrganPledges(prev => [newPledge, ...prev]);
    
    // Update user profile if donor
    if (user.role === 'donor') {
      setUser(prev => ({
        ...prev,
        organPledged: true,
        pledgedOrgans: pledgeData.organs
      }));
    }
    
    showToast('Organ pledge registered successfully! Certificate generated.', 'success');
    setActiveCertModal({ type: 'organ', data: newPledge });
  };

  // Update Inventory (Blood Bank Action)
  const updateBloodStock = (bankId, bloodGroup, deltaUnits, component = 'Whole Blood') => {
    setBloodBanks(prev => prev.map(bank => {
      if (bank.id === bankId) {
        const updatedInventory = bank.inventory.map(item => {
          if (item.bloodGroup === bloodGroup && item.component === component) {
            return { ...item, units: Math.max(0, item.units + deltaUnits) };
          }
          return item;
        });
        return { ...bank, inventory: updatedInventory };
      }
      return bank;
    }));
    showToast(`Inventory updated for ${bloodGroup} (${component})`, 'info');
  };

  return (
    <AppContext.Provider value={{
      darkMode,
      setDarkMode,
      lang,
      setLang,
      currentRole,
      switchRole,
      user,
      setUser,
      authModalOpen,
      setAuthModalOpen,
      donors,
      setDonors,
      bloodBanks,
      setBloodBanks,
      hospitals,
      emergencyRequests,
      createEmergencyRequest,
      acceptEmergencyRequest,
      camps,
      organPledges,
      registerOrganPledge,
      updateBloodStock,
      notifications,
      toasts,
      showToast,
      activeSOSModal,
      setActiveSOSModal,
      activeDonorCardModal,
      setActiveDonorCardModal,
      activeCertModal,
      setActiveCertModal
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
