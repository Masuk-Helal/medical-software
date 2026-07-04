/**
 * expenses-data.js — Shared expense records and category config.
 * Requires employees-data.js (EMPLOYEES) to be loaded first.
 * Replace with a real API fetch when backend is ready.
 */
const CATEGORY_CFG = {
  Salary:      { cls: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',       hex: '#2563eb', icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>` },
  Equipment:   { cls: 'bg-purple-50 text-purple-700 ring-1 ring-purple-200', hex: '#9333ea', icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>` },
  Utilities:   { cls: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',    hex: '#d97706', icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>` },
  Maintenance: { cls: 'bg-teal-50 text-teal-700 ring-1 ring-teal-200',       hex: '#0d9488', icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>` },
  Other:       { cls: 'bg-gray-100 text-gray-600 ring-1 ring-gray-200',     hex: '#6b7280', icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>` },
};

function catCfg(c) { return CATEGORY_CFG[c] || CATEGORY_CFG.Other; }

// Groups an employee role into a broad staff group used for Salary-card filtering.
const ROLE_GROUPS = ['Doctor', 'Nurse', 'Ward Boy', 'Other Staff'];
function roleGroup(role) {
  const r = (role || '').toLowerCase();
  if (r.includes('nurse')) return 'Nurse';
  if (r.includes('ward boy')) return 'Ward Boy';
  if (r.includes('dr') || ['cardiologist', 'neurologist', 'orthopedic surgeon', 'oncologist', 'gynecologist', 'radiologist'].includes(r)) return 'Doctor';
  return 'Other Staff';
}

// Salary rows are generated live from active/on-leave employees.
function salaryExpenses() {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
  return EMPLOYEES
    .filter(e => e.status !== 'Inactive')
    .map(e => ({
      title: `Salary — ${e.name}`,
      category: 'Salary',
      role: roleGroup(e.role),
      date: monthStart,
      amount: e.salary,
    }));
}

let EXPENSES = [
  { title: 'Digital X-Ray Machine',        category: 'Equipment',   date: '2028-05-12', amount: 18500 },
  { title: 'ICU Patient Monitors (x4)',     category: 'Equipment',   date: '2028-05-28', amount: 9600  },
  { title: 'Ultrasonography Unit',          category: 'Equipment',   date: '2028-06-03', amount: 14200 },
  { title: 'Electricity Bill — May',        category: 'Utilities',   date: '2028-05-30', amount: 2100  },
  { title: 'Water & Sanitation — May',      category: 'Utilities',   date: '2028-05-30', amount: 640   },
  { title: 'HVAC Servicing',                category: 'Maintenance', date: '2028-06-08', amount: 1200  },
  { title: 'Ambulance Repair',              category: 'Maintenance', date: '2028-06-15', amount: 850   },
  { title: 'Office Stationery & Supplies',  category: 'Other',       date: '2028-06-01', amount: 320   },
];

function allExpenses() {
  return [...salaryExpenses(), ...EXPENSES].sort((a, b) => new Date(b.date) - new Date(a.date));
}
