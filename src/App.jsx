import React, { useState, useMemo } from 'react';
import {
  Zap,
  LayoutDashboard,
  ShieldAlert,
  Wrench,
  Smartphone,
  BookOpen,
  Sun,
  Moon,
  Users,
  CheckCircle2,
  Clock,
  IndianRupee,
  AlertTriangle,
  Star,
  MapPin,
  Calendar,
  FileText,
  Lock,
  Camera,
  PhoneCall,
  Award,
  TrendingUp,
  ChevronRight,
  Plus,
  Search,
  Filter,
  LogOut,
  Check,
  X,
  Building2,
  ShieldCheck,
  Upload,
  Menu
} from 'lucide-react';
import LoginScreen from './LoginScreen.jsx';
import { DEMO_USERS, ROLES, clearSession, loadSession, saveSession } from './auth.js';

// --- INITIAL DATA: Realistic Assam / Dibrugarh Context ---

const SERVICES_CATALOGUE = [
  // Tier 1: Domestic / Single-Phase (≤ 230V AC)
  {
    id: 'srv-1',
    category: 'Residential',
    name: 'Ceiling / Exhaust Fan Install or Repair',
    tier: 'Tier 1',
    minGrade: 'L1',
    licenceReq: 'ITI + VoltCraft L1',
    engineerSignoff: false,
    labour: 320,
    materialEst: 180,
    desc: 'Includes capacitor check, regulator fitting, mounting & safety wire test.'
  },
  {
    id: 'srv-2',
    category: 'Residential',
    name: 'Switch & Socket Replacement (Up to 3 pts)',
    tier: 'Tier 1',
    minGrade: 'L1',
    licenceReq: 'ITI + VoltCraft L1',
    engineerSignoff: false,
    labour: 220,
    materialEst: 150,
    desc: 'Modular or surface switch/socket replacement with polarity verification.'
  },
  {
    id: 'srv-3',
    category: 'Residential',
    name: 'Single-Phase Wiring Fault Diagnosis',
    tier: 'Tier 1',
    minGrade: 'L2',
    licenceReq: 'ITI + VoltCraft L2',
    engineerSignoff: false,
    labour: 450,
    materialEst: 200,
    desc: 'Insulation resistance & continuity check for tripping or dead circuits.'
  },
  {
    id: 'srv-4',
    category: 'Residential',
    name: 'MCB & Single-Phase DB Maintenance',
    tier: 'Tier 1',
    minGrade: 'L2',
    licenceReq: 'ITI + VoltCraft L2',
    engineerSignoff: true,
    labour: 600,
    materialEst: 450,
    desc: 'DB dressing, loose terminal torque check, RCCB/ELCB trip test.'
  },
  {
    id: 'srv-5',
    category: 'Residential',
    name: 'Inverter & Battery Installation (≤ 2 kVA)',
    tier: 'Tier 1',
    minGrade: 'L2',
    licenceReq: 'ITI + VoltCraft L2',
    engineerSignoff: false,
    labour: 850,
    materialEst: 300,
    desc: 'Battery gravity check, lug crimping, changeover wiring & load test.'
  },
  {
    id: 'srv-6',
    category: 'Residential',
    name: 'House Electrical Safety Audit',
    tier: 'Tier 1',
    minGrade: 'L2',
    licenceReq: 'Qualified Tech + Engineer Review',
    engineerSignoff: true,
    labour: 1299,
    materialEst: 0,
    desc: 'Full thermal check, Megger test, earthing value & written safety report.'
  },
  // Tier 2: Commercial & Restricted / Licensed (415V 3-Phase & High-Risk)
  {
    id: 'srv-7',
    category: 'Commercial',
    name: 'Shop / Office Commercial Maintenance',
    tier: 'Tier 2',
    minGrade: 'L3',
    licenceReq: 'Wireman Permit + Supervisor',
    engineerSignoff: true,
    labour: 1100,
    materialEst: 350,
    desc: 'Preventive inspection for retail outlets, clinics, offices & restaurants.'
  },
  {
    id: 'srv-8',
    category: 'Advanced',
    name: '3-Phase DB / Panel Maintenance',
    tier: 'Tier 2',
    minGrade: 'L5',
    licenceReq: 'Contractor Licence + Supervisor',
    engineerSignoff: true,
    labour: 2800,
    materialEst: 900,
    desc: 'Strictly restricted: busbar check, contactor test, phase balancing.'
  },
  {
    id: 'srv-9',
    category: 'Advanced',
    name: '3-Phase Motor Installation & Servicing',
    tier: 'Tier 2',
    minGrade: 'L4',
    licenceReq: 'Wireman Permit + Engineer Oversight',
    engineerSignoff: true,
    labour: 2200,
    materialEst: 600,
    desc: 'Star-delta starter check, winding Megger test & alignment verification.'
  },
  {
    id: 'srv-10',
    category: 'Advanced',
    name: 'Electrical Load Assessment (Commercial)',
    tier: 'Tier 2',
    minGrade: 'L6',
    licenceReq: 'District Senior Electrical Engineer',
    engineerSignoff: true,
    labour: 4500,
    materialEst: 0,
    desc: 'Harmonics, peak load profiling & sanction-load compliance report.'
  }
];

const INITIAL_TECHNICIANS = [
  {
    id: 'TECH-01',
    name: 'Bhaskar Jyoti Das',
    grade: 'L3',
    role: 'Senior Field Technician',
    itiStatus: 'NCVT Electrician + Wireman Permit',
    rating: 4.8,
    safetyStatus: 'Cleared',
    onDuty: true,
    baseSalary: 20500,
    qualityBonus: 1800,
    csatBonus: 1200,
    attendanceBonus: 1000,
    jobsCompleted: 142
  },
  {
    id: 'TECH-02',
    name: 'Ananya Gogoi',
    grade: 'L2',
    role: 'Qualified Field Technician',
    itiStatus: 'NCVT Electrician (2024)',
    rating: 4.9,
    safetyStatus: 'Cleared',
    onDuty: true,
    baseSalary: 16500,
    qualityBonus: 1500,
    csatBonus: 1400,
    attendanceBonus: 1000,
    jobsCompleted: 98
  },
  {
    id: 'TECH-03',
    name: 'Rituraj Boruah',
    grade: 'L2',
    role: 'Qualified Field Technician',
    itiStatus: 'SCVT Wireman (2023)',
    rating: 4.6,
    safetyStatus: 'Cleared',
    onDuty: true,
    baseSalary: 16000,
    qualityBonus: 1200,
    csatBonus: 1000,
    attendanceBonus: 1000,
    jobsCompleted: 86
  },
  {
    id: 'TECH-04',
    name: 'Manash Pratim Saikia',
    grade: 'L1',
    role: 'Junior Electrical Technician',
    itiStatus: 'NCVT Electrician (2025)',
    rating: 4.4,
    safetyStatus: 'Cleared',
    onDuty: false,
    baseSalary: 13500,
    qualityBonus: 900,
    csatBonus: 800,
    attendanceBonus: 1000,
    jobsCompleted: 34
  },
  {
    id: 'TECH-05',
    name: 'Dipankar Kalita',
    grade: 'L0',
    role: 'Apprentice Trainee (NAPS)',
    itiStatus: 'ITI Final Year (NAPS Reg.)',
    rating: 4.5,
    safetyStatus: 'Supervised Only',
    onDuty: true,
    baseSalary: 10000,
    qualityBonus: 0,
    csatBonus: 0,
    attendanceBonus: 500,
    jobsCompleted: 12
  },
  {
    id: 'TECH-06',
    name: 'Pranjal Hazarika',
    grade: 'L5',
    role: 'Field Supervisor',
    itiStatus: 'Supervisor Competency Cert.',
    rating: 4.9,
    safetyStatus: 'Cleared (HT/3-Ph Auth)',
    onDuty: true,
    baseSalary: 32000,
    qualityBonus: 2500,
    csatBonus: 1800,
    attendanceBonus: 1000,
    jobsCompleted: 215
  }
];

const GRADE_RANK = { L0: 0, L1: 1, L2: 2, L3: 3, L4: 4, L5: 5, L6: 6 };

const LOTO_STEPS = [
  { id: 'risk', label: '1. 5-Point Risk Assessment (wet area, height, PPE worn)' },
  { id: 'isolate', label: '2. Isolate & Lockout/Tagout (MCB off, LOTO padlock applied)' },
  { id: 'test', label: '3. Test Before Touch (Zero energy confirmed with multimeter)' },
  { id: 'tools', label: '4. Insulated VDE Tools Used (1000V rated gloves & drivers)' },
  { id: 'restore', label: '5. Restore & Verify (Polarity, earth continuity, load test)' },
  { id: 'photo', label: '6. Mandatory Before & After Photo Proof Uploaded' }
];

const INITIAL_JOBS = [
  {
    id: 'VC-2026-101',
    customer: 'Dr. Hemanta Baruah',
    phone: '+91 94350 11223',
    address: 'Milan Nagar, Lane 4, Dibrugarh',
    serviceId: 'srv-4',
    serviceName: 'MCB & Single-Phase DB Maintenance',
    tier: 'Tier 1',
    minGrade: 'L2',
    engineerSignoff: true,
    date: '2026-12-27',
    slot: '10:00 AM - 12:00 PM',
    status: 'Completed',
    assignedTechId: 'TECH-02',
    labour: 600,
    materialEst: 450,
    totalWithGst: 1239,
    notes: 'Main RCCB trips randomly during AC startup.',
    loto: { risk: true, isolate: true, test: true, tools: true, restore: true, photo: true },
    approvedByEngineer: true,
    rating: 5,
    complaint: ''
  },
  {
    id: 'VC-2026-102',
    customer: 'Brahmaputra Bakers & Cafe',
    phone: '+91 98641 55410',
    address: 'HS Road, Near Chowkidingee, Dibrugarh',
    serviceId: 'srv-8',
    serviceName: '3-Phase DB / Panel Maintenance',
    tier: 'Tier 2',
    minGrade: 'L5',
    engineerSignoff: true,
    date: '2026-12-27',
    slot: '02:00 PM - 04:00 PM',
    status: 'Assigned',
    assignedTechId: 'TECH-06',
    labour: 2800,
    materialEst: 900,
    totalWithGst: 4366,
    notes: 'Phase-B imbalance suspected near oven panel. Supervisor required.',
    loto: { risk: true, isolate: true, test: false, tools: false, restore: false, photo: false },
    approvedByEngineer: false,
    rating: null,
    complaint: ''
  },
  {
    id: 'VC-2026-103',
    customer: 'Rina Phukan',
    phone: '+91 70021 88342',
    address: 'Boiragimoth, Near ASTC, Dibrugarh',
    serviceId: 'srv-1',
    serviceName: 'Ceiling / Exhaust Fan Install or Repair',
    tier: 'Tier 1',
    minGrade: 'L1',
    engineerSignoff: false,
    date: '2026-12-27',
    slot: '04:00 PM - 06:00 PM',
    status: 'Pending Assignment',
    assignedTechId: null,
    labour: 320,
    materialEst: 180,
    totalWithGst: 590,
    notes: 'Bedroom ceiling fan running very slow.',
    loto: { risk: false, isolate: false, test: false, tools: false, restore: false, photo: false },
    approvedByEngineer: false,
    rating: null,
    complaint: ''
  },
  {
    id: 'VC-2026-104',
    customer: 'Assam Valley Coaching Centre',
    phone: '+91 99540 32198',
    address: 'Graham Bazar, Dibrugarh',
    serviceId: 'srv-7',
    serviceName: 'Shop / Office Commercial Maintenance',
    tier: 'Tier 2',
    minGrade: 'L3',
    engineerSignoff: true,
    date: '2026-12-28',
    slot: '09:00 AM - 11:00 AM',
    status: 'Awaiting Approval',
    assignedTechId: 'TECH-01',
    labour: 1100,
    materialEst: 350,
    totalWithGst: 1711,
    notes: 'Quarterly AMC checkup of 3 classrooms and projector outlets.',
    loto: { risk: true, isolate: true, test: true, tools: true, restore: true, photo: true },
    approvedByEngineer: false,
    rating: null,
    complaint: ''
  }
];

const INITIAL_INCIDENTS = [
  {
    id: 'INC-01',
    date: '2026-12-22',
    type: 'Near-Miss',
    location: 'Amolapatty, Dibrugarh',
    reportedBy: 'Rituraj Boruah (L2)',
    summary: 'Exposed neutral wire found inside damp wooden meter box. Isolated immediately, customer advised to upgrade box.',
    status: 'Resolved'
  }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  // Signed-in user ({ role, email, name }), restored from localStorage on refresh
  const [currentUser, setCurrentUser] = useState(loadSession);
  const [users, setUsers] = useState(DEMO_USERS);
  const [activeTab, setActiveTab] = useState(() => (currentUser ? ROLES[currentUser.role].homeTab : null));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Shared Interactive State
  const [technicians, setTechnicians] = useState(INITIAL_TECHNICIANS);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [incidents, setIncidents] = useState(INITIAL_INCIDENTS);
  const [selectedTechId, setSelectedTechId] = useState('TECH-02');
  const [leaveRequests, setLeaveRequests] = useState([
    { id: 'LV-1', techName: 'Manash Pratim Saikia', dates: '2026-12-30', reason: 'Family medical visit', status: 'Pending' }
  ]);
  const [toast, setToast] = useState(null);

  // Customer Portal Form State
  const [custServiceId, setCustServiceId] = useState('srv-1');
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custAddress, setCustAddress] = useState('');
  const [custDate, setCustDate] = useState('2026-12-28');
  const [custSlot, setCustSlot] = useState('10:00 AM - 12:00 PM');
  const [custNotes, setCustNotes] = useState('');
  const [custPhotoPreview, setCustPhotoPreview] = useState(null);
  const [trackId, setTrackId] = useState('VC-2026-101');

  // Blueprint Calculator State
  const [calcJobsPerDay, setCalcJobsPerDay] = useState(4);
  const [calcTicketSize, setCalcTicketSize] = useState(650);
  const [calcAmcs, setCalcAmcs] = useState(12);
  const [calcBlueprintTab, setCalcBlueprintTab] = useState('finance');

  // Engineer Dashboard Filter
  const [jobTierFilter, setJobTierFilter] = useState('ALL');
  const [incidentSummary, setIncidentSummary] = useState('');
  const [incidentType, setIncidentType] = useState('Near-Miss');
  const [incidentLocation, setIncidentLocation] = useState('');

  // Technician Leave Form
  const [leaveDate, setLeaveDate] = useState('2027-01-02');
  const [leaveReason, setLeaveReason] = useState('');

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // --- Derived Metrics ---
  const selectedService = useMemo(
    () => SERVICES_CATALOGUE.find((s) => s.id === custServiceId) || SERVICES_CATALOGUE[0],
    [custServiceId]
  );

  const selectedTech = useMemo(
    () => technicians.find((t) => t.id === selectedTechId) || technicians[0],
    [technicians, selectedTechId]
  );

  const completedJobsCount = jobs.filter((j) => j.status === 'Completed').length;
  const pendingJobsCount = jobs.filter((j) => j.status !== 'Completed').length;
  const openComplaintsCount = jobs.filter((j) => j.complaint && j.complaint.trim().length > 0).length;
  const activeTechCount = technicians.filter((t) => t.onDuty).length;
  const liveBookingRevenue = jobs.reduce((sum, j) => sum + (j.labour + j.materialEst), 0);

  // --- Authentication ---
  const handleLogin = ({ role, email, name }) => {
    const user = { role, email, name };
    saveSession(user);
    setCurrentUser(user);
    setActiveTab(ROLES[role].homeTab);
    window.scrollTo(0, 0);
  };

  const handleRegister = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
    handleLogin(newUser);
  };

  const handleLogout = () => {
    clearSession();
    setCurrentUser(null);
    setActiveTab(null);
    setMobileMenuOpen(false);
    setToast(null);
    // Don't leave one person's half-filled booking for the next person to sign in
    setCustName('');
    setCustPhone('');
    setCustAddress('');
    setCustNotes('');
    setCustPhotoPreview(null);
    window.scrollTo(0, 0);
  };

  // --- Actions ---
  const handleAssignJob = (jobId, techId) => {
    const job = jobs.find((j) => j.id === jobId);
    const tech = technicians.find((t) => t.id === techId);
    if (!job || !tech) return;

    // Strict safety guardrail: block unqualified technicians from restricted/higher-tier work
    if (GRADE_RANK[tech.grade] < GRADE_RANK[job.minGrade]) {
      showToast(
        `Safety Block: ${tech.name} (${tech.grade}) is NOT authorised for ${job.serviceName} (Requires ${job.minGrade}+).`,
        'error'
      );
      return;
    }

    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, assignedTechId: techId, status: 'Assigned' } : j
      )
    );
    showToast(`Assigned ${jobId} to ${tech.name} (${tech.grade}).`);
  };

  const handleToggleLoto = (jobId, stepId) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? { ...j, loto: { ...j.loto, [stepId]: !j.loto[stepId] } }
          : j
      )
    );
  };

  const handleTechCompleteJob = (jobId) => {
    const job = jobs.find((j) => j.id === jobId);
    const allChecked = Object.values(job.loto).every(Boolean);
    if (!allChecked) {
      showToast('Mandatory 6-Step LOTO Safety Checklist must be 100% completed first.', 'error');
      return;
    }
    const nextStatus = job.engineerSignoff ? 'Awaiting Approval' : 'Completed';
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, status: nextStatus } : j))
    );
    showToast(
      nextStatus === 'Awaiting Approval'
        ? `Job ${jobId} sent to District Senior Engineer for final inspection.`
        : `Job ${jobId} marked Completed!`
    );
  };

  const handleEngineerApprove = (jobId) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, status: 'Completed', approvedByEngineer: true } : j
      )
    );
    showToast(`Technical sign-off approved for ${jobId}.`);
  };

  const handleToggleAttendance = (techId) => {
    setTechnicians((prev) =>
      prev.map((t) => (t.id === techId ? { ...t, onDuty: !t.onDuty } : t))
    );
    const t = technicians.find((x) => x.id === techId);
    showToast(`${t.name} checked ${!t.onDuty ? 'IN (On Duty)' : 'OUT (Off Duty)'}.`);
  };

  const handleCustomerBook = (e) => {
    e.preventDefault();
    if (!custName || !custPhone || !custAddress) {
      showToast('Please enter your name, phone number, and Dibrugarh address.', 'error');
      return;
    }
    const subtotal = selectedService.labour + selectedService.materialEst;
    const totalWithGst = Math.round(subtotal * 1.18);
    const newId = `VC-2026-${100 + jobs.length + 1}`;
    const newJob = {
      id: newId,
      customer: custName,
      phone: custPhone,
      address: custAddress,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      tier: selectedService.tier,
      minGrade: selectedService.minGrade,
      engineerSignoff: selectedService.engineerSignoff,
      date: custDate,
      slot: custSlot,
      status: 'Pending Assignment',
      assignedTechId: null,
      labour: selectedService.labour,
      materialEst: selectedService.materialEst,
      totalWithGst,
      notes: custNotes || 'Standard customer booking.',
      loto: { risk: false, isolate: false, test: false, tools: false, restore: false, photo: false },
      approvedByEngineer: false,
      rating: null,
      complaint: ''
    };
    setJobs((prev) => [newJob, ...prev]);
    setTrackId(newId);
    setCustName('');
    setCustPhone('');
    setCustAddress('');
    setCustNotes('');
    setCustPhotoPreview(null);
    showToast(`Booking Confirmed! ID: ${newId}. Added to Admin & Engineer Queue.`);
  };

  const handleReportIncident = (e) => {
    e.preventDefault();
    if (!incidentSummary || !incidentLocation) return;
    setIncidents((prev) => [
      {
        id: `INC-0${prev.length + 1}`,
        date: '2026-12-27',
        type: incidentType,
        location: incidentLocation,
        reportedBy: 'District Engineer',
        summary: incidentSummary,
        status: 'Open Review'
      },
      ...prev
    ]);
    setIncidentSummary('');
    setIncidentLocation('');
    showToast('Safety incident logged for immediate CTO & Engineer review.');
  };

  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    if (!leaveReason) return;
    setLeaveRequests((prev) => [
      {
        id: `LV-${prev.length + 1}`,
        techName: selectedTech.name,
        dates: leaveDate,
        reason: leaveReason,
        status: 'Pending'
      },
      ...prev
    ]);
    setLeaveReason('');
    showToast(`Leave request submitted for ${selectedTech.name}.`);
  };

  const handleRateJob = (jobId, stars) => {
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, rating: stars } : j)));
    showToast(`Thank you! Rated ${jobId} with ${stars}★.`);
  };

  const handleFileComplaint = (jobId, text) => {
    setJobs((prev) => prev.map((j) => (j.id === jobId ? { ...j, complaint: text } : j)));
    showToast(`Complaint/warranty claim registered for ${jobId}.`);
  };

  // Theme helper classes
  const bg = darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';
  const card = darkMode
    ? 'bg-slate-900 border-slate-800'
    : 'bg-white border-slate-200 shadow-sm';
  const muted = darkMode ? 'text-slate-400' : 'text-slate-500';
  const inputCls = darkMode
    ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-400 focus:border-amber-500'
    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-amber-600';

  const navItems = [
    { id: 'admin', label: 'Admin Dashboard', icon: LayoutDashboard },
    { id: 'engineer', label: 'District Engineer', icon: ShieldAlert },
    { id: 'tech', label: 'Technician App', icon: Smartphone },
    { id: 'customer', label: 'Customer Portal', icon: Wrench },
    { id: 'blueprint', label: 'Blueprint & SOPs', icon: BookOpen }
  ];

  if (!currentUser) {
    return (
      <LoginScreen
        users={users}
        onLogin={handleLogin}
        onRegister={handleRegister}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        theme={{ bg, card, muted, inputCls }}
      />
    );
  }

  const currentRole = ROLES[currentUser.role];
  const visibleNavItems = currentRole.navTabs.map((id) => navItems.find((item) => item.id === id));

  // Financial Calculator Derived Values
  const calcMonthlyJobs = calcJobsPerDay * 6 * 24;
  const calcJobRev = calcMonthlyJobs * calcTicketSize;
  const calcAmcRev = calcAmcs * 3500;
  const calcTotalRev = calcJobRev + calcAmcRev;
  const calcDirectCost = calcMonthlyJobs * 150 + calcAmcRev * 0.2;
  const calcFixedOpEx = 260000;
  const calcEbitda = calcTotalRev - calcDirectCost - calcFixedOpEx;
  const calcBreakEvenJobs = Math.max(
    0,
    Math.ceil((calcFixedOpEx - calcAmcRev * 0.8) / Math.max(1, calcTicketSize - 150))
  );

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row transition-colors duration-200 ${bg}`}>
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-xl border flex items-center gap-2 text-sm font-medium animate-bounce ${
            toast.type === 'error'
              ? 'bg-red-600 border-red-500 text-white'
              : 'bg-emerald-600 border-emerald-500 text-white'
          }`}
        >
          {toast.type === 'error' ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          {toast.msg}
        </div>
      )}

      {/* Mobile Top Bar */}
      <div className={`lg:hidden flex items-center justify-between p-4 border-b ${card}`}>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-black">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold leading-tight">VoltCraft</div>
            <div className={`text-[11px] ${muted}`}>Dibrugarh, Assam</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg border ${card}`}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg border ${card}`}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile User Badge */}
      <div className={`lg:hidden flex items-center justify-between gap-3 px-4 py-2.5 border-b ${card}`}>
        <div className="min-w-0">
          <div className="text-xs font-semibold truncate" title={currentUser.email}>{currentUser.email}</div>
          <div className="text-[11px] font-bold text-amber-500">{currentRole.label}</div>
        </div>
        <button
          onClick={handleLogout}
          className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold ${card}`}
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      {/* Persistent Left Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } lg:flex lg:flex-col lg:w-64 lg:min-h-screen border-r shrink-0 p-4 justify-between ${card}`}
      >
        <div>
          <div className="hidden lg:flex items-center gap-3 mb-8 px-1">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg tracking-tight leading-none">VoltCraft</h1>
              <p className={`text-[11px] mt-1 ${muted}`}>Services Pvt. Ltd. • Assam</p>
            </div>
          </div>

          {/* User Badge (near the top: the sidebar stretches to the full page height) */}
          <div className={`hidden lg:block mb-6 p-3 rounded-xl border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
            <div className="text-sm font-bold truncate">{currentUser.name}</div>
            <div className={`text-xs truncate ${muted}`} title={currentUser.email}>{currentUser.email}</div>
            <span className="inline-block mt-2 px-2 py-0.5 rounded bg-amber-500/20 text-amber-500 text-[11px] font-bold">
              {currentRole.label}
            </span>
            <button
              onClick={handleLogout}
              className={`mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-lg border text-xs font-semibold transition ${card}`}
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>

          <nav className="space-y-1.5">
            {visibleNavItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : darkMode
                      ? 'text-slate-300 hover:bg-slate-800'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 space-y-3">
          <div className={`p-3 rounded-xl border text-xs ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-amber-50 border-amber-200'}`}>
            <div className="flex items-center gap-1.5 font-bold text-amber-500 mb-1">
              <ShieldCheck className="w-4 h-4" /> Safety Policy Active
            </div>
            <p className={muted}>Zero live-line work. L0/L1 techs strictly blocked from Tier-2 3-phase jobs.</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`hidden lg:flex w-full items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-semibold transition ${card}`}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
        {/* ================= 1. ADMIN DASHBOARD ================= */}
        {activeTab === 'admin' && (
          <div className="space-y-6 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold">Executive Admin Dashboard</h2>
                <p className={`text-sm ${muted}`}>
                  Central HQ View • Pilot Unit: Dibrugarh, Assam (FY 2026–27)
                </p>
              </div>
              <button
                onClick={() => setActiveTab('customer')}
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-4 py-2 rounded-xl text-sm shadow"
              >
                <Plus className="w-4 h-4" /> New Customer Booking
              </button>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Employees', value: technicians.length + 2, sub: '6 Techs, 1 Eng, 1 Ops', icon: Users, color: 'text-blue-500' },
                { label: 'Active Technicians', value: `${activeTechCount} / ${technicians.length}`, sub: 'Currently On Duty', icon: ShieldCheck, color: 'text-emerald-500' },
                { label: 'Total Bookings', value: jobs.length, sub: `${completedJobsCount} Done • ${pendingJobsCount} Pending`, icon: Calendar, color: 'text-amber-500' },
                { label: 'Open Complaints', value: openComplaintsCount, sub: 'SLA: 24hr resolution', icon: AlertTriangle, color: openComplaintsCount > 0 ? 'text-red-500' : 'text-emerald-500' },
                { label: 'Est. Monthly Revenue', value: '₹4,16,400', sub: `Live queue: ₹${liveBookingRevenue.toLocaleString('en-IN')}`, icon: IndianRupee, color: 'text-emerald-500' },
                { label: 'Monthly Expenses', value: '₹3,46,400', sub: 'Fixed + Parts + Welfare', icon: TrendingUp, color: 'text-rose-500' },
                { label: 'Net Operating Profit', value: '₹70,000', sub: '16.8% EBITDA Margin', icon: Award, color: 'text-amber-500' },
                { label: 'Active B2B AMCs', value: '12', sub: '₹42,000/mo recurring', icon: Building2, color: 'text-indigo-500' }
              ].map((kpi, i) => {
                const Icon = kpi.icon;
                return (
                  <div key={i} className={`p-4 rounded-2xl border ${card}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-medium ${muted}`}>{kpi.label}</span>
                      <Icon className={`w-4 h-4 ${kpi.color}`} />
                    </div>
                    <div className="text-xl md:text-2xl font-extrabold">{kpi.value}</div>
                    <div className={`text-[11px] mt-1 ${muted}`}>{kpi.sub}</div>
                  </div>
                );
              })}
            </div>

            {/* Chart & District Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Simple SVG / Bar Revenue vs Expense Chart */}
              <div className={`p-5 rounded-2xl border ${card}`}>
                <h3 className="font-bold text-base mb-1">Revenue vs. Expense Trajectory (Dibrugarh Pilot)</h3>
                <p className={`text-xs mb-5 ${muted}`}>Monthly ramp-up in ₹ Lakhs (M3 Soft Launch → M12 Steady State)</p>
                <div className="flex items-end justify-between gap-2 h-48 pt-4">
                  {[
                    { m: 'M3', rev: 0.85, exp: 2.63 },
                    { m: 'M5', rev: 2.19, exp: 3.06 },
                    { m: 'M7', rev: 3.27, exp: 3.29 },
                    { m: 'M9', rev: 3.96, exp: 3.42 },
                    { m: 'M10', rev: 4.16, exp: 3.46 },
                    { m: 'M12', rev: 4.23, exp: 3.46 }
                  ].map((d) => (
                    <div key={d.m} className="flex-1 flex flex-col items-center gap-1.5">
                      <div className="w-full flex items-end justify-center gap-1 h-36">
                        <div
                          style={{ height: `${(d.rev / 4.5) * 100}%` }}
                          className="w-3.5 sm:w-5 bg-emerald-500 rounded-t-md transition-all"
                          title={`Revenue: ₹${d.rev}L`}
                        />
                        <div
                          style={{ height: `${(d.exp / 4.5) * 100}%` }}
                          className="w-3.5 sm:w-5 bg-rose-500/80 rounded-t-md transition-all"
                          title={`Expense: ₹${d.exp}L`}
                        />
                      </div>
                      <span className={`text-xs font-semibold ${muted}`}>{d.m}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-5 mt-4 text-xs font-medium">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Revenue (₹L)</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-rose-500 inline-block" /> Expenses (₹L)</span>
                </div>
              </div>

              {/* District Table */}
              <div className={`p-5 rounded-2xl border overflow-x-auto ${card}`}>
                <h3 className="font-bold text-base mb-1">District-Wise Operations</h3>
                <p className={`text-xs mb-4 ${muted}`}>Phase-wise expansion gate criteria enforced</p>
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className={`border-b text-xs uppercase ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                      <th className="py-2.5">District</th>
                      <th className="py-2.5">Status</th>
                      <th className="py-2.5">Techs</th>
                      <th className="py-2.5">AMCs</th>
                      <th className="py-2.5 text-right">Target Rev</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/30">
                    <tr>
                      <td className="py-3 font-semibold">Dibrugarh (Pilot)</td>
                      <td className="py-3"><span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-500">Active</span></td>
                      <td className="py-3">6</td>
                      <td className="py-3">12</td>
                      <td className="py-3 text-right font-semibold">₹4.16L/mo</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-semibold">Jorhat (Phase 2)</td>
                      <td className="py-3"><span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-500">Planned Q3</span></td>
                      <td className="py-3">6 (Target)</td>
                      <td className="py-3">0</td>
                      <td className="py-3 text-right">₹3.80L/mo</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-semibold">Tinsukia (Phase 2)</td>
                      <td className="py-3"><span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-500">Planned Q4</span></td>
                      <td className="py-3">8 (Target)</td>
                      <td className="py-3">0</td>
                      <td className="py-3 text-right">₹4.90L/mo</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Live Bookings Table */}
            <div className={`p-5 rounded-2xl border overflow-x-auto ${card}`}>
              <h3 className="font-bold text-base mb-4">Live Bookings Overview ({jobs.length})</h3>
              <table className="w-full text-sm text-left min-w-[680px]">
                <thead>
                  <tr className={`border-b text-xs uppercase ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                    <th className="py-2.5">Job ID</th>
                    <th className="py-2.5">Customer</th>
                    <th className="py-2.5">Service</th>
                    <th className="py-2.5">Tier</th>
                    <th className="py-2.5">Quote (Incl. GST)</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/30">
                  {jobs.map((j) => (
                    <tr key={j.id}>
                      <td className="py-3 font-mono text-xs font-bold">{j.id}</td>
                      <td className="py-3">
                        <div className="font-semibold">{j.customer}</div>
                        <div className={`text-xs ${muted}`}>{j.address}</div>
                      </td>
                      <td className="py-3">{j.serviceName}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${j.tier === 'Tier 2' ? 'bg-rose-500/15 text-rose-500' : 'bg-blue-500/15 text-blue-500'}`}>
                          {j.tier} ({j.minGrade}+)
                        </span>
                      </td>
                      <td className="py-3 font-semibold">₹{j.totalWithGst.toLocaleString('en-IN')}</td>
                      <td className="py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            j.status === 'Completed'
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : j.status === 'Awaiting Approval'
                              ? 'bg-purple-500/15 text-purple-400'
                              : 'bg-amber-500/15 text-amber-500'
                          }`}
                        >
                          {j.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= 2. DISTRICT ENGINEER DASHBOARD ================= */}
        {activeTab === 'engineer' && (
          <div className="space-y-6 max-w-7xl mx-auto">
            <div>
              <h2 className="text-2xl font-bold">District Senior Electrical Engineer Portal</h2>
              <p className={`text-sm ${muted}`}>
                Independent technical governance, stop-work authority, and licensing compliance for Dibrugarh Unit
              </p>
            </div>

            {/* Technician Roster */}
            <div className={`p-5 rounded-2xl border overflow-x-auto ${card}`}>
              <h3 className="font-bold text-base mb-4">Technician Competency & Authorisation Roster</h3>
              <table className="w-full text-sm text-left min-w-[700px]">
                <thead>
                  <tr className={`border-b text-xs uppercase ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                    <th className="py-2.5">ID</th>
                    <th className="py-2.5">Name</th>
                    <th className="py-2.5">Grade</th>
                    <th className="py-2.5">Qualification / Permit</th>
                    <th className="py-2.5">Rating</th>
                    <th className="py-2.5">Duty Status</th>
                    <th className="py-2.5">Safety Clearance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/30">
                  {technicians.map((t) => (
                    <tr key={t.id}>
                      <td className="py-3 font-mono text-xs">{t.id}</td>
                      <td className="py-3 font-semibold">{t.name}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-500 text-xs font-bold">{t.grade}</span>
                      </td>
                      <td className={`py-3 text-xs ${muted}`}>{t.itiStatus}</td>
                      <td className="py-3 flex items-center gap-1 font-semibold">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> {t.rating}
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${t.onDuty ? 'bg-emerald-500/15 text-emerald-500' : 'bg-slate-500/20 text-slate-400'}`}>
                          {t.onDuty ? 'On Duty' : 'Off Duty'}
                        </span>
                      </td>
                      <td className="py-3 text-xs font-medium">{t.safetyStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Job Allocation & Safety Filter */}
            <div className={`p-5 rounded-2xl border ${card}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-bold text-base">Job Allocation & Approval Queue</h3>
                  <p className={`text-xs ${muted}`}>System automatically blocks L0/L1 techs from Tier-2 licensed work.</p>
                </div>
                <div className="flex gap-2">
                  {['ALL', 'Tier 1', 'Tier 2'].map((f) => (
                    <button
                      key={f}
                      onClick={() => setJobTierFilter(f)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                        jobTierFilter === f
                          ? 'bg-amber-500 border-amber-500 text-slate-950'
                          : card
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {jobs
                  .filter((j) => jobTierFilter === 'ALL' || j.tier === jobTierFilter)
                  .map((job) => (
                    <div
                      key={job.id}
                      className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                        darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold">{job.id}</span>
                          <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${job.tier === 'Tier 2' ? 'bg-rose-500/20 text-rose-400' : 'bg-blue-500/20 text-blue-400'}`}>
                            {job.tier} • Min {job.minGrade}+
                          </span>
                          <span className="text-xs font-semibold text-amber-500">{job.status}</span>
                        </div>
                        <div className="font-bold mt-1">{job.serviceName}</div>
                        <div className={`text-xs ${muted}`}>{job.customer} • {job.address}</div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={job.assignedTechId || ''}
                          onChange={(e) => handleAssignJob(job.id, e.target.value)}
                          className={`text-xs px-3 py-2 rounded-lg border outline-none ${inputCls}`}
                        >
                          <option value="">Assign Technician...</option>
                          {technicians.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.name} ({t.grade}) {GRADE_RANK[t.grade] < GRADE_RANK[job.minGrade] ? '— Restricted' : ''}
                            </option>
                          ))}
                        </select>

                        {job.status === 'Awaiting Approval' && (
                          <button
                            onClick={() => handleEngineerApprove(job.id)}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1"
                          >
                            <ShieldCheck className="w-4 h-4" /> Approve & Sign Off
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Safety Incident / Near-Miss Log */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <form onSubmit={handleReportIncident} className={`p-5 rounded-2xl border space-y-3 ${card}`}>
                <h3 className="font-bold text-base flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" /> Log Safety Audit / Near-Miss
                </h3>
                <select
                  value={incidentType}
                  onChange={(e) => setIncidentType(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${inputCls}`}
                >
                  <option>Near-Miss</option>
                  <option>PPE / Tool Violation</option>
                  <option>Customer Wiring Hazard</option>
                  <option>Electrical Shock Incident</option>
                </select>
                <input
                  value={incidentLocation}
                  onChange={(e) => setIncidentLocation(e.target.value)}
                  placeholder="Location in Dibrugarh (e.g., Graham Bazar)"
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${inputCls}`}
                  required
                />
                <textarea
                  value={incidentSummary}
                  onChange={(e) => setIncidentSummary(e.target.value)}
                  placeholder="Describe hazard, isolation taken, and corrective action..."
                  rows={3}
                  className={`w-full px-3 py-2 rounded-lg border text-sm ${inputCls}`}
                  required
                />
                <button type="submit" className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm px-4 py-2 rounded-xl">
                  Submit Incident Report
                </button>
              </form>

              <div className={`p-5 rounded-2xl border ${card}`}>
                <h3 className="font-bold text-base mb-3">Recent Safety Logs ({incidents.length})</h3>
                <div className="space-y-3">
                  {incidents.map((inc) => (
                    <div key={inc.id} className={`p-3 rounded-xl border text-xs ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex justify-between font-bold mb-1">
                        <span className="text-amber-500">{inc.id} • {inc.type}</span>
                        <span className={muted}>{inc.date}</span>
                      </div>
                      <p className="mb-1">{inc.summary}</p>
                      <div className={muted}>Location: {inc.location} • Status: <b>{inc.status}</b></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= 3. TECHNICIAN APP (MOBILE VIEW) ================= */}
        {activeTab === 'tech' && (
          <div className="max-w-md mx-auto space-y-4">
            <div className="text-center mb-2">
              <h2 className="text-xl font-bold">VoltCraft Field Technician App</h2>
              <p className={`text-xs ${muted}`}>Mobile-first workflow with mandatory 6-step LOTO checklist</p>
            </div>

            {/* Simulated Mobile Frame */}
            <div className={`rounded-3xl border-2 overflow-hidden shadow-2xl ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300'}`}>
              {/* App Header */}
              <div className="bg-amber-500 text-slate-950 p-4 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold uppercase opacity-80">Logged in as</div>
                  <select
                    value={selectedTechId}
                    onChange={(e) => setSelectedTechId(e.target.value)}
                    className="bg-transparent font-extrabold text-base outline-none cursor-pointer"
                  >
                    {technicians.map((t) => (
                      <option key={t.id} value={t.id} className="text-slate-900">
                        {t.name} ({t.grade})
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={() => handleToggleAttendance(selectedTech.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-extrabold shadow ${
                    selectedTech.onDuty ? 'bg-slate-950 text-emerald-400' : 'bg-white text-slate-800'
                  }`}
                >
                  {selectedTech.onDuty ? '● ON DUTY' : '○ CHECK IN'}
                </button>
              </div>

              <div className="p-4 space-y-5">
                {/* Ethical Salary & Incentive Breakdown */}
                <div className={`p-3.5 rounded-2xl border ${darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="text-xs font-bold text-amber-500 mb-2 flex items-center gap-1.5">
                    <IndianRupee className="w-3.5 h-3.5" /> Monthly Pay & Ethical Incentives
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>Base Salary: <b>₹{selectedTech.baseSalary.toLocaleString('en-IN')}</b></div>
                    <div>Quality/Safety: <b>₹{selectedTech.qualityBonus}</b></div>
                    <div>CSAT Bonus: <b>₹{selectedTech.csatBonus}</b></div>
                    <div>Attendance: <b>₹{selectedTech.attendanceBonus}</b></div>
                  </div>
                  <div className="border-t border-slate-700/40 mt-2 pt-2 flex justify-between text-sm font-extrabold">
                    <span>Total Est. Earnings</span>
                    <span className="text-emerald-500">
                      ₹{(selectedTech.baseSalary + selectedTech.qualityBonus + selectedTech.csatBonus + selectedTech.attendanceBonus).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Assigned Jobs */}
                <div>
                  <h3 className="font-bold text-sm mb-2">My Assigned Jobs</h3>
                  {jobs.filter((j) => j.assignedTechId === selectedTech.id).length === 0 ? (
                    <div className={`p-4 rounded-xl border text-center text-xs ${muted} ${card}`}>
                      No active jobs assigned to {selectedTech.name}. Ask District Engineer to assign one.
                    </div>
                  ) : (
                    jobs
                      .filter((j) => j.assignedTechId === selectedTech.id)
                      .map((job) => (
                        <div key={job.id} className={`p-3.5 rounded-2xl border mb-3 space-y-3 ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="font-mono text-[11px] font-bold text-amber-500">{job.id} • {job.slot}</div>
                              <div className="font-bold text-sm">{job.serviceName}</div>
                              <div className={`text-xs flex items-center gap-1 mt-0.5 ${muted}`}>
                                <MapPin className="w-3 h-3" /> {job.address}
                              </div>
                            </div>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400">
                              {job.status}
                            </span>
                          </div>

                          {/* 6-Step Mandatory LOTO Checklist */}
                          <div className={`p-2.5 rounded-xl border text-xs space-y-1.5 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
                            <div className="font-bold text-rose-400 flex items-center gap-1">
                              <Lock className="w-3 h-3" /> Mandatory 6-Step LOTO Checklist
                            </div>
                            {LOTO_STEPS.map((step) => (
                              <label key={step.id} className="flex items-start gap-2 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={!!job.loto[step.id]}
                                  onChange={() => handleToggleLoto(job.id, step.id)}
                                  className="mt-0.5 accent-emerald-500"
                                />
                                <span className={job.loto[step.id] ? 'line-through opacity-70' : ''}>{step.label}</span>
                              </label>
                            ))}
                          </div>

                          {job.status !== 'Completed' && (
                            <button
                              onClick={() => handleTechCompleteJob(job.id)}
                              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                            >
                              {job.engineerSignoff ? 'Submit for Engineer Inspection' : 'Mark Job Complete'}
                            </button>
                          )}
                        </div>
                      ))
                  )}
                </div>

                {/* Leave Request Form */}
                <form onSubmit={handleLeaveSubmit} className={`p-3.5 rounded-2xl border space-y-2 ${card}`}>
                  <div className="text-xs font-bold">Quick Leave Application</div>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={leaveDate}
                      onChange={(e) => setLeaveDate(e.target.value)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg border flex-1 ${inputCls}`}
                    />
                    <input
                      placeholder="Reason..."
                      value={leaveReason}
                      onChange={(e) => setLeaveReason(e.target.value)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg border flex-1 ${inputCls}`}
                      required
                    />
                  </div>
                  <button type="submit" className="w-full py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold">
                    Apply Leave ({leaveRequests.length} on file)
                  </button>
                </form>

                {/* Emergency SOS Button */}
                <button
                  onClick={() => showToast('EMERGENCY SOS TRIGGERED! Alert sent to District Senior Engineer & Ambulance (108).', 'error')}
                  className="w-full py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/30"
                >
                  <PhoneCall className="w-4 h-4" /> EMERGENCY SOS (Call Engineer / 108)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= 4. CUSTOMER BOOKING PORTAL ================= */}
        {activeTab === 'customer' && (
          <div className="max-w-6xl mx-auto space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Customer Service Booking Portal</h2>
              <p className={`text-sm ${muted}`}>
                Upfront pricing • Verified ITI technicians • 18% GST Invoice (SAC 9987) • 30-day warranty
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Booking Form */}
              <form onSubmit={handleCustomerBook} className={`lg:col-span-2 p-6 rounded-2xl border space-y-4 ${card}`}>
                <h3 className="font-bold text-lg">Book an Electrical Service (Dibrugarh)</h3>

                <div>
                  <label className="block text-xs font-bold mb-1">Select Service from Live Catalogue</label>
                  <select
                    value={custServiceId}
                    onChange={(e) => setCustServiceId(e.target.value)}
                    className={`w-full px-3 py-2.5 rounded-xl border text-sm ${inputCls}`}
                  >
                    {SERVICES_CATALOGUE.map((s) => (
                      <option key={s.id} value={s.id}>
                        [{s.category}] {s.name} — ₹{s.labour} labour ({s.tier})
                      </option>
                    ))}
                  </select>
                  <div className={`mt-2 p-3 rounded-xl text-xs border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-amber-50 border-amber-200'}`}>
                    <p className="font-semibold">{selectedService.desc}</p>
                    <p className={`mt-1 ${muted}`}>
                      Qualification: <b>{selectedService.licenceReq}</b> • Engineer Sign-off: <b>{selectedService.engineerSignoff ? 'Mandatory' : 'Standard'}</b>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    placeholder="Full Name *"
                    value={custName}
                    onChange={(e) => setCustName(e.target.value)}
                    className={`px-3 py-2.5 rounded-xl border text-sm ${inputCls}`}
                    required
                  />
                  <input
                    placeholder="Phone / WhatsApp (+91) *"
                    value={custPhone}
                    onChange={(e) => setCustPhone(e.target.value)}
                    className={`px-3 py-2.5 rounded-xl border text-sm ${inputCls}`}
                    required
                  />
                </div>

                <input
                  placeholder="Full Address in Dibrugarh / Assam *"
                  value={custAddress}
                  onChange={(e) => setCustAddress(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm ${inputCls}`}
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={custDate}
                    onChange={(e) => setCustDate(e.target.value)}
                    className={`px-3 py-2.5 rounded-xl border text-sm ${inputCls}`}
                  />
                  <select
                    value={custSlot}
                    onChange={(e) => setCustSlot(e.target.value)}
                    className={`px-3 py-2.5 rounded-xl border text-sm ${inputCls}`}
                  >
                    <option>09:00 AM - 11:00 AM</option>
                    <option>10:00 AM - 12:00 PM</option>
                    <option>02:00 PM - 04:00 PM</option>
                    <option>04:00 PM - 06:00 PM</option>
                  </select>
                </div>

                <textarea
                  placeholder="Describe the electrical issue (optional)..."
                  value={custNotes}
                  onChange={(e) => setCustNotes(e.target.value)}
                  rows={2}
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm ${inputCls}`}
                />

                <div className="flex items-center gap-3">
                  <label className={`cursor-pointer inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold ${card}`}>
                    <Upload className="w-4 h-4 text-amber-500" /> Upload Issue Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setCustPhotoPreview(URL.createObjectURL(file));
                      }}
                    />
                  </label>
                  {custPhotoPreview && (
                    <img src={custPhotoPreview} alt="Preview" className="w-12 h-12 rounded-lg object-cover border border-amber-500" />
                  )}
                </div>

                {/* Instant GST Quote Box */}
                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Upfront Labour Charge</span>
                    <span>₹{selectedService.labour}</span>
                  </div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Est. Material / Consumables</span>
                    <span>₹{selectedService.materialEst}</span>
                  </div>
                  <div className="flex justify-between text-xs mb-2">
                    <span>GST (18% under SAC 9987)</span>
                    <span>₹{Math.round((selectedService.labour + selectedService.materialEst) * 0.18)}</span>
                  </div>
                  <div className="border-t border-slate-600/30 pt-2 flex justify-between font-extrabold text-base">
                    <span>Estimated Total</span>
                    <span className="text-amber-500">
                      ₹{Math.round((selectedService.labour + selectedService.materialEst) * 1.18)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-lg"
                >
                  Confirm Booking & Send to District Engineer
                </button>
              </form>

              {/* Track Booking & Rate / Complain */}
              <div className={`p-5 rounded-2xl border space-y-4 ${card}`}>
                <h3 className="font-bold text-base">Track Booking / Warranty</h3>
                <select
                  value={trackId}
                  onChange={(e) => setTrackId(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl border text-xs ${inputCls}`}
                >
                  {jobs.map((j) => (
                    <option key={j.id} value={j.id}>{j.id} — {j.customer}</option>
                  ))}
                </select>

                {(() => {
                  const tracked = jobs.find((j) => j.id === trackId);
                  if (!tracked) return null;
                  return (
                    <div className={`p-4 rounded-xl border text-xs space-y-2.5 ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex justify-between font-bold">
                        <span className="font-mono text-amber-500">{tracked.id}</span>
                        <span>{tracked.status}</span>
                      </div>
                      <div className="font-semibold text-sm">{tracked.serviceName}</div>
                      <div className={muted}>{tracked.date} • {tracked.slot}</div>
                      <div>Assigned: <b>{technicians.find((t) => t.id === tracked.assignedTechId)?.name || 'Pending Engineer Assignment'}</b></div>

                      <div className="border-t border-slate-700/30 pt-2">
                        <div className="font-semibold mb-1">Rate Service:</div>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <button
                              key={s}
                              onClick={() => handleRateJob(tracked.id, s)}
                              className="p-1"
                            >
                              <Star className={`w-5 h-5 ${tracked.rating >= s ? 'text-amber-400 fill-amber-400' : 'text-slate-500'}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => handleFileComplaint(tracked.id, 'Customer requested 30-day warranty callback check.')}
                        className="w-full py-2 rounded-lg border border-rose-500/40 text-rose-400 hover:bg-rose-500/10 font-semibold"
                      >
                        Raise Complaint / Warranty Claim
                      </button>
                      {tracked.complaint && (
                        <div className="text-[11px] text-rose-400">Logged: {tracked.complaint}</div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {/* ================= 5. STARTUP BLUEPRINT & SOPs ================= */}
        {activeTab === 'blueprint' && (
          <div className="max-w-6xl mx-auto space-y-6">
            <div>
              <h2 className="text-2xl font-bold">VoltCraft Startup Blueprint & SOPs</h2>
              <p className={`text-sm ${muted}`}>Interactive financial model, Assam legal compliance & ITI career ladder</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'finance', label: 'Financial Model & Break-Even' },
                { id: 'legal', label: 'Assam Legal Compliance' },
                { id: 'training', label: '30/60/90-Day ITI Ladder' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setCalcBlueprintTab(t.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold border ${
                    calcBlueprintTab === t.id
                      ? 'bg-amber-500 border-amber-500 text-slate-950'
                      : card
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {calcBlueprintTab === 'finance' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { name: '1-District Pilot (Dibrugarh)', cap: '₹10.0L – ₹12.5L', techs: '6 Techs + 1 Eng', target: '₹4.16L/mo rev' },
                    { name: '3-District Expansion', cap: '₹33.0L', techs: '20 Techs + 3 Eng', target: '₹12.8L/mo rev' },
                    { name: '10-District Assam Scale', cap: '₹1.15 Cr', techs: '75 Techs + 10 Eng', target: '₹44.0L/mo rev' }
                  ].map((s) => (
                    <div key={s.name} className={`p-4 rounded-2xl border ${card}`}>
                      <div className="font-bold text-sm text-amber-500">{s.name}</div>
                      <div className="text-2xl font-extrabold mt-1">{s.cap}</div>
                      <div className={`text-xs mt-1 ${muted}`}>{s.techs} • Target: {s.target}</div>
                    </div>
                  ))}
                </div>

                {/* Live Interactive Break-Even Calculator */}
                <div className={`p-6 rounded-2xl border space-y-5 ${card}`}>
                  <h3 className="font-bold text-lg">Live 1-District Break-Even Calculator</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="text-xs font-bold block mb-1">Jobs / Day / Tech: {calcJobsPerDay}</label>
                      <input type="range" min="1" max="7" step="0.5" value={calcJobsPerDay} onChange={(e) => setCalcJobsPerDay(Number(e.target.value))} className="w-full accent-amber-500" />
                    </div>
                    <div>
                      <label className="text-xs font-bold block mb-1">Avg Ticket Size: ₹{calcTicketSize}</label>
                      <input type="range" min="350" max="1500" step="50" value={calcTicketSize} onChange={(e) => setCalcTicketSize(Number(e.target.value))} className="w-full accent-amber-500" />
                    </div>
                    <div>
                      <label className="text-xs font-bold block mb-1">Active B2B AMCs (₹3.5k): {calcAmcs}</label>
                      <input type="range" min="0" max="30" step="1" value={calcAmcs} onChange={(e) => setCalcAmcs(Number(e.target.value))} className="w-full accent-amber-500" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                    <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className={`text-[11px] ${muted}`}>Monthly Jobs</div>
                      <div className="text-xl font-extrabold">{calcMonthlyJobs}</div>
                    </div>
                    <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className={`text-[11px] ${muted}`}>Total Monthly Rev</div>
                      <div className="text-xl font-extrabold text-emerald-500">₹{Math.round(calcTotalRev).toLocaleString('en-IN')}</div>
                    </div>
                    <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className={`text-[11px] ${muted}`}>Est. EBITDA</div>
                      <div className={`text-xl font-extrabold ${calcEbitda >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        ₹{Math.round(calcEbitda).toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className={`text-[11px] ${muted}`}>Break-Even Jobs / Mo</div>
                      <div className="text-xl font-extrabold text-amber-500">{calcBreakEvenJobs}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {calcBlueprintTab === 'legal' && (
              <div className={`p-5 rounded-2xl border overflow-x-auto ${card}`}>
                <h3 className="font-bold text-base mb-4">Assam Legal & Regulatory Compliance Checklist</h3>
                <table className="w-full text-sm text-left min-w-[650px]">
                  <thead>
                    <tr className={`border-b text-xs uppercase ${darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                      <th className="py-2.5">Law / Licence</th>
                      <th className="py-2.5">Authority</th>
                      <th className="py-2.5">Requirement / Threshold</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/30">
                    {[
                      ['Companies Act, 2013', 'MCA (ROC Shillong)', 'Pvt. Ltd. COI, PAN, TAN, INC-20A', 'Mandatory'],
                      ['GST Act (SAC 9987)', 'CBIC / Assam State Tax', '18% GST above ₹20L turnover', 'Mandatory'],
                      ['Electrical Contractor Licence', 'Electrical Licensing Board, Assam', 'Class I/II + Supervisor & Wireman Permits', 'Mandatory'],
                      ['CEA Safety Regulations, 2023', 'Central Electricity Authority', 'Designated persons, LOTO, PPE, earthing', 'Mandatory'],
                      ['Assam Minimum Wages (2026)', 'Labour Dept., Govt. of Assam', 'Semi-Skilled ₹12,257 • Skilled ₹15,323/mo', 'Mandatory'],
                      ['EPFO & ESIC', 'MoLE, Govt. of India', 'EPFO ≥ 20 staff • ESIC ≥ 10 staff', 'Threshold'],
                      ['Apprentices Act / NAPS', 'MSDE / DGT', 'Formal stipend contract for ITI students', 'Mandatory (Trainees)']
                    ].map(([law, auth, req, stat]) => (
                      <tr key={law}>
                        <td className="py-3 font-semibold">{law}</td>
                        <td className={`py-3 text-xs ${muted}`}>{auth}</td>
                        <td className="py-3 text-xs">{req}</td>
                        <td className="py-3"><span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-500">{stat}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {calcBlueprintTab === 'training' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`p-5 rounded-2xl border space-y-3 ${card}`}>
                  <h3 className="font-bold text-base">30 / 60 / 90-Day ITI Onboarding</h3>
                  <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-bold text-amber-500 text-sm">Days 1–30: Foundation & Zero-Harm Safety</div>
                    <p className={`text-xs mt-1 ${muted}`}>LOTO, PPE, shock CPR, fire safety, residential wiring, multimeter handling & Technician App.</p>
                  </div>
                  <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-bold text-amber-500 text-sm">Days 31–60: Paired Field Shadowing</div>
                    <p className={`text-xs mt-1 ${muted}`}>Assisted jobs with Senior Tech, fault diagnosis, DB dressing, earthing tests & customer etiquette.</p>
                  </div>
                  <div className={`p-3 rounded-xl border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="font-bold text-amber-500 text-sm">Days 61–90: Independent Tier-1 Certification</div>
                    <p className={`text-xs mt-1 ${muted}`}>Solo domestic jobs under remote Engineer review, live practical exam & confirmation to L1/L2.</p>
                  </div>
                </div>

                <div className={`p-5 rounded-2xl border space-y-2 ${card}`}>
                  <h3 className="font-bold text-base mb-2">Career Ladder (L0 → L6)</h3>
                  {[
                    ['L0', 'Apprentice Trainee (NAPS)', '₹9k–₹11k stipend'],
                    ['L1', 'Junior Electrical Technician', '₹12.5k–₹14k + inc.'],
                    ['L2', 'Qualified Field Technician', '₹15.5k–₹18k + inc.'],
                    ['L3', 'Senior Field Technician', '₹19.5k–₹23k + inc.'],
                    ['L4', 'Team Leader', '₹24k–₹28k + inc.'],
                    ['L5', 'Field Supervisor (Cert.)', '₹30k–₹38k + inc.'],
                    ['L6', 'District Technical Coordinator', '₹40k–₹50k + bonus']
                  ].map(([g, role, pay]) => (
                    <div key={g} className={`flex items-center justify-between p-2.5 rounded-lg border text-xs ${darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-500">{g}</span>
                        <span className="font-semibold">{role}</span>
                      </div>
                      <span className="font-bold text-emerald-500">{pay}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}