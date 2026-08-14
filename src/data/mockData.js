export const INITIAL_DONORS = [
  {
    id: 'DON-101',
    name: 'Rahul Kumar',
    age: 28,
    gender: 'Male',
    bloodGroup: 'O-',
    phone: '+91 98765 43210',
    email: 'rahul.kumar@gmail.com',
    city: 'Patna',
    state: 'Bihar',
    address: 'Boring Road, Patna, Bihar',
    location: { lat: 25.611, lng: 85.144 },
    lastDonationDate: '2026-04-10',
    totalDonations: 6,
    availability: 'Available',
    verified: true,
    aadhaarVerified: true,
    organPledged: true,
    pledgedOrgans: ['Kidneys', 'Corneas']
  },
  {
    id: 'DON-102',
    name: 'Priya Sharma',
    age: 24,
    gender: 'Female',
    bloodGroup: 'A+',
    phone: '+91 98123 87654',
    email: 'priya.s@gmail.com',
    city: 'Patna',
    state: 'Bihar',
    address: 'Kankarbagh, Patna, Bihar',
    location: { lat: 25.594, lng: 85.161 },
    lastDonationDate: '2026-01-15',
    totalDonations: 4,
    availability: 'Available',
    verified: true,
    aadhaarVerified: true,
    organPledged: false,
    pledgedOrgans: []
  },
  {
    id: 'DON-103',
    name: 'Amitabh Sen',
    age: 32,
    gender: 'Male',
    bloodGroup: 'B+',
    phone: '+91 97456 12390',
    email: 'amitabh.sen@yahoo.com',
    city: 'Kolkata',
    state: 'West Bengal',
    address: 'Salt Lake Sector 5, Kolkata',
    location: { lat: 22.5726, lng: 88.4331 },
    lastDonationDate: '2026-05-20',
    totalDonations: 12,
    availability: 'Available',
    verified: true,
    aadhaarVerified: true,
    organPledged: true,
    pledgedOrgans: ['Heart', 'Liver', 'Kidneys', 'Lungs']
  },
  {
    id: 'DON-104',
    name: 'Ananya Deshmukh',
    age: 29,
    gender: 'Female',
    bloodGroup: 'AB-',
    phone: '+91 91234 56789',
    email: 'ananya.d@gmail.com',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: 'Andheri West, Mumbai',
    location: { lat: 19.1197, lng: 72.8464 },
    lastDonationDate: '2026-06-01',
    totalDonations: 3,
    availability: 'Available',
    verified: true,
    aadhaarVerified: true,
    organPledged: true,
    pledgedOrgans: ['Corneas']
  },
  {
    id: 'DON-105',
    name: 'Vikram Singh',
    age: 35,
    gender: 'Male',
    bloodGroup: 'O+',
    phone: '+91 99887 76655',
    email: 'vikram.singh@outlook.com',
    city: 'New Delhi',
    state: 'Delhi',
    address: 'Connaught Place, New Delhi',
    location: { lat: 28.6315, lng: 77.2167 },
    lastDonationDate: '2026-07-02',
    totalDonations: 9,
    availability: 'Donated Recently',
    verified: true,
    aadhaarVerified: true,
    organPledged: false,
    pledgedOrgans: []
  }
];

export const INITIAL_BLOOD_BANKS = [
  {
    id: 'BB-201',
    name: 'Patna Central Red Cross Blood Bank',
    city: 'Patna',
    state: 'Bihar',
    address: 'Near Gandhi Maidan, Patna, Bihar',
    contact: '+91 612 2201928',
    location: { lat: 25.6207, lng: 85.1415 },
    verified: true,
    inventory: [
      { bloodGroup: 'A+', units: 24, component: 'Whole Blood', expiryDate: '2026-08-28' },
      { bloodGroup: 'A-', units: 5, component: 'Whole Blood', expiryDate: '2026-08-20' },
      { bloodGroup: 'B+', units: 38, component: 'Whole Blood', expiryDate: '2026-09-02' },
      { bloodGroup: 'B-', units: 8, component: 'Whole Blood', expiryDate: '2026-08-15' },
      { bloodGroup: 'O+', units: 45, component: 'Whole Blood', expiryDate: '2026-08-25' },
      { bloodGroup: 'O-', units: 3, component: 'Whole Blood', expiryDate: '2026-08-10' },
      { bloodGroup: 'AB+', units: 12, component: 'Whole Blood', expiryDate: '2026-09-01' },
      { bloodGroup: 'AB-', units: 2, component: 'Whole Blood', expiryDate: '2026-08-12' }
    ]
  },
  {
    id: 'BB-202',
    name: 'AIIMS Patna Blood Transfusion Center',
    city: 'Patna',
    state: 'Bihar',
    address: 'Phulwari Sharif, Patna, Bihar',
    contact: '+91 612 2451000',
    location: { lat: 25.5606, lng: 85.0487 },
    verified: true,
    inventory: [
      { bloodGroup: 'A+', units: 50, component: 'RBC', expiryDate: '2026-09-10' },
      { bloodGroup: 'O-', units: 8, component: 'Plasma', expiryDate: '2026-08-18' },
      { bloodGroup: 'B+', units: 42, component: 'Platelets', expiryDate: '2026-08-04' },
      { bloodGroup: 'AB+', units: 18, component: 'RBC', expiryDate: '2026-08-30' }
    ]
  },
  {
    id: 'BB-203',
    name: 'Rotary Lion Blood Bank Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    address: 'Tughlakabad Institutional Area, New Delhi',
    contact: '+91 11 2995 5300',
    location: { lat: 28.5135, lng: 77.2625 },
    verified: true,
    inventory: [
      { bloodGroup: 'O+', units: 62, component: 'Whole Blood', expiryDate: '2026-09-05' },
      { bloodGroup: 'O-', units: 12, component: 'Whole Blood', expiryDate: '2026-08-22' },
      { bloodGroup: 'A+', units: 31, component: 'Whole Blood', expiryDate: '2026-08-29' }
    ]
  }
];

export const INITIAL_HOSPITALS = [
  {
    id: 'HOSP-301',
    name: 'Paras HMRI Hospital',
    city: 'Patna',
    state: 'Bihar',
    address: 'NH 30, Bailey Road, Raja Bazar, Patna',
    contact: '+91 612 710 7777',
    location: { lat: 25.6095, lng: 85.088 },
    verified: true,
    icubeds: 45,
    organTransplantUnit: true
  },
  {
    id: 'HOSP-302',
    name: 'AIIMS New Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    address: 'Sri Aurobindo Marg, Ansari Nagar, New Delhi',
    contact: '+91 11 2658 8500',
    location: { lat: 28.5672, lng: 77.2100 },
    verified: true,
    icubeds: 120,
    organTransplantUnit: true
  },
  {
    id: 'HOSP-303',
    name: 'Tata Medical Center',
    city: 'Kolkata',
    state: 'West Bengal',
    address: 'DH Block, Action Area I, New Town, Kolkata',
    contact: '+91 33 6605 7000',
    location: { lat: 22.584, lng: 88.471 },
    verified: true,
    icubeds: 60,
    organTransplantUnit: true
  }
];

export const INITIAL_EMERGENCY_REQUESTS = [
  {
    id: 'REQ-901',
    patientName: 'Sunita Devi',
    bloodGroup: 'O-',
    unitsNeeded: 3,
    hospitalName: 'Paras HMRI Hospital, Patna',
    city: 'Patna',
    contactPhone: '+91 98760 11223',
    urgency: 'CRITICAL',
    reason: 'Emergency Accident Surgery',
    status: 'ACTIVE',
    createdAt: '2026-07-30T18:30:00Z',
    respondedDonors: ['DON-101']
  },
  {
    id: 'REQ-902',
    patientName: 'Aarav Mehta',
    bloodGroup: 'AB-',
    unitsNeeded: 2,
    hospitalName: 'AIIMS Patna',
    city: 'Patna',
    contactPhone: '+91 94310 99887',
    urgency: 'HIGH',
    reason: 'Thalassemia Blood Transfusion',
    status: 'ACTIVE',
    createdAt: '2026-07-30T15:10:00Z',
    respondedDonors: []
  }
];

export const INITIAL_CAMPS = [
  {
    id: 'CAMP-501',
    title: 'Mega Monsoon Blood Donation Drive Patna',
    organizer: 'Red Cross Society Patna & Rotary Youth',
    date: '2026-08-05',
    time: '09:00 AM - 05:00 PM',
    venue: 'Gandhi Maidan Gate No. 1, Patna',
    city: 'Patna',
    contact: '+91 612 2500111',
    targetUnits: 300,
    registeredVolunteers: 42
  },
  {
    id: 'CAMP-502',
    title: 'Gift of Life Organ & Blood Awareness Camp',
    organizer: 'Lions Club Delhi Central',
    date: '2026-08-12',
    time: '10:00 AM - 04:00 PM',
    venue: 'Pragati Maidan Hall 4, New Delhi',
    city: 'New Delhi',
    contact: '+91 11 4100 2233',
    targetUnits: 500,
    registeredVolunteers: 89
  }
];

export const FAQS_ORGAN_DONATION = [
  {
    q: "Who can register as an Organ Donor in India?",
    a: "Any citizen above 18 years of age can legally pledge their organs for donation. Minors require parental or legal guardian consent according to the Transplantation of Human Organs Act."
  },
  {
    q: "Can a living person donate organs?",
    a: "Yes, living donors can donate one kidney, part of the liver, and part of the lungs to immediate family members (spouse, children, parents, siblings) under statutory guidelines."
  },
  {
    q: "What organs and tissues can be pledged after death?",
    a: "After brain stem death, organs like Heart, Kidneys, Liver, Lungs, Pancreas, and Intestines can save up to 8 lives. Tissues like Corneas (eyes), Skin, Bones, and Heart Valves can transform over 50 lives."
  },
  {
    q: "Myth: Will organ donation disfigure the body during funeral?",
    a: "Fact: Absolutely not. Organ retrieval is performed by specialized surgical teams with deep respect. Reconstructive techniques ensure normal body appearance for open-casket or traditional last rites."
  },
  {
    q: "Does pledging on LifeFlow carry legal validity?",
    a: "Pledging generates a digital donor card and notifies your family. In India, family consent is required at the time of donation, so sharing your pledge with family is essential."
  }
];
