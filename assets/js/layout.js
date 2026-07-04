/**
 * layout.js — Injects sidebar, header, modal, and dropdowns into every page.
 * Each page must define: <script>const BASE = './' or '../'</script>
 * before including this file.
 */

// ─── Navigation links ────────────────────────────────────────────────────────

const NAV_LINKS = [
  {
    label: 'Dashboard',
    href: `${BASE}index.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>`,
  },
  {
    label: 'Patients',
    href: `${BASE}pages/patients.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>`,
  },
  {
    label: 'Ward & Cabin',
    href: `${BASE}pages/ward-cabin.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 18v-7a2 2 0 012-2h14a2 2 0 012 2v7M3 18h18M3 18v1a1 1 0 001 1h1a1 1 0 001-1v-1m10 0v1a1 1 0 001 1h1a1 1 0 001-1v-1M7 11V7a2 2 0 012-2h6a2 2 0 012 2v4"/>`,
  },
  {
    label: 'Appointment',
    href: `${BASE}pages/appointment.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>`,
  },
  {
    label: 'Billing',
    href: `${BASE}pages/billing.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"/>`,
  },
  {
    label: 'Employee',
    href: `${BASE}pages/employee.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>`,
  },
  {
    label: 'Attendance',
    href: `${BASE}pages/attendance.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-5 9l2 2 4-4"/>`,
  },
  {
    label: 'Expense',
    href: `${BASE}pages/expense.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>`,
  },
  {
    label: 'Activity',
    href: `${BASE}pages/activity.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>`,
  },
  {
    label: 'Promotions',
    href: `${BASE}pages/promotions.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>`,
  },
  {
    label: 'Settings',
    href: `${BASE}pages/settings.html`,
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>`,
  },
];

// ─── Sample notifications ─────────────────────────────────────────────────────

const NOTIFICATIONS = [
  { icon: 'user',     color: 'teal',   title: 'New patient admitted',       body: 'Sarah Johnson was admitted to Ward B.',     time: '2 min ago',  unread: true },
  { icon: 'calendar', color: 'blue',   title: 'Appointment reminder',        body: 'Dr. Ahmed has 3 appointments at 10:00 AM.', time: '15 min ago', unread: true },
  { icon: 'bill',     color: 'purple', title: 'Invoice #1042 overdue',       body: 'Payment of $1,200 is pending since Jun 28.', time: '1 hr ago',  unread: true },
  { icon: 'alert',    color: 'rose',   title: 'Low bed availability',        body: 'Only 2 beds remaining in ICU.',             time: '3 hr ago',  unread: false },
  { icon: 'check',    color: 'green',  title: 'Lab results ready',           body: 'Blood test results for patient #402.',      time: 'Yesterday', unread: false },
];

const NOTIF_UNREAD = NOTIFICATIONS.filter(n => n.unread).length;

function notifIconPath(type) {
  const paths = {
    user:     `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>`,
    calendar: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>`,
    bill:     `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"/>`,
    alert:    `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>`,
    check:    `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>`,
  };
  return paths[type] || paths.check;
}

const COLOR_MAP = {
  teal:   { bg: 'bg-teal-100',   text: 'text-teal-600'   },
  blue:   { bg: 'bg-blue-100',   text: 'text-blue-600'   },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
  rose:   { bg: 'bg-rose-100',   text: 'text-rose-600'   },
  green:  { bg: 'bg-green-100',  text: 'text-green-600'  },
};

// ─── Builders ────────────────────────────────────────────────────────────────

function buildSidebar() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navHTML = NAV_LINKS.map(link => {
    const linkPage = link.href.split('/').pop();
    const isActive = linkPage === currentPage;
    return `
      <a href="${link.href}" class="nav-item ${isActive ? 'active' : ''} flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${isActive ? 'text-white' : 'text-teal-100'}">
        <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">${link.icon}</svg>
        ${link.label}
      </a>`;
  }).join('');

  return `
    <aside id="sidebar-wrapper" class="w-64 sm:w-56 bg-gradient-to-b from-teal-700 to-teal-900 text-white flex flex-col shadow-xl flex-shrink-0 fixed inset-y-0 left-0 z-50 -translate-x-full lg:translate-x-0 lg:static transition-transform duration-300">
      <div class="px-6 py-5 border-b border-teal-600 flex items-center justify-between">
        <a href="${BASE}index.html" class="flex items-center gap-2">
          <div class="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
            <svg class="w-5 h-5 text-teal-700" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm1 11H9v-2H7V9h2V7h2v2h2v2h-2v2z"/>
            </svg>
          </div>
          <span class="font-bold text-lg tracking-wide">MediCare</span>
        </a>
        <button id="close-sidebar" class="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">${navHTML}</nav>
      <div class="px-4 py-4 border-t border-teal-600">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-xs font-bold flex-shrink-0">Dr</div>
          <div class="text-xs min-w-0">
            <p class="font-semibold truncate">Dr. Admin</p>
            <p class="text-teal-300 truncate">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
    <div id="sidebar-overlay" class="hidden fixed inset-0 bg-black/40 z-40 lg:hidden"></div>`;
}

function buildNotifDropdown() {
  const items = NOTIFICATIONS.map(n => {
    const c = COLOR_MAP[n.color];
    return `
      <div class="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors ${n.unread ? 'bg-blue-50/40' : ''}">
        <div class="w-8 h-8 ${c.bg} rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg class="w-4 h-4 ${c.text}" fill="none" stroke="currentColor" viewBox="0 0 24 24">${notifIconPath(n.icon)}</svg>
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-2">
            <p class="text-sm font-medium text-gray-800 truncate">${n.title}</p>
            ${n.unread ? '<span class="w-2 h-2 bg-teal-500 rounded-full flex-shrink-0"></span>' : ''}
          </div>
          <p class="text-xs text-gray-500 mt-0.5 leading-relaxed">${n.body}</p>
          <p class="text-xs text-gray-400 mt-1">${n.time}</p>
        </div>
      </div>`;
  }).join('<div class="border-t border-gray-100"></div>');

  return `
    <div id="notif-dropdown" class="hidden absolute right-0 top-full mt-2 w-80 max-w-[90vw] bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden">
      <div class="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <h3 class="text-sm font-semibold text-gray-800">Notifications</h3>
        <button id="mark-all-read" class="text-xs text-teal-600 hover:text-teal-700 font-medium">Mark all read</button>
      </div>
      <div class="max-h-80 overflow-y-auto">${items}</div>
      <div class="px-4 py-3 border-t border-gray-100 text-center">
        <a href="#" class="text-xs text-teal-600 hover:text-teal-700 font-medium">View all notifications</a>
      </div>
    </div>`;
}

function buildProfileDropdown() {
  return `
    <div id="profile-dropdown" class="hidden absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-100 bg-teal-50">
        <p class="text-sm font-semibold text-gray-800">Dr. Admin</p>
        <p class="text-xs text-gray-500 mt-0.5">admin@medicare.com</p>
        <span class="inline-block mt-1.5 text-xs bg-teal-100 text-teal-700 font-medium px-2 py-0.5 rounded-full">Administrator</span>
      </div>
      <div class="py-1">
        <a href="${BASE}index.html" class="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
          <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          Dashboard
        </a>
        <a href="${BASE}pages/settings.html" class="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
          <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          Settings
        </a>
      </div>
      <div class="border-t border-gray-100 py-1">
        <button onclick="alert('Logged out!')" class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
          Logout
        </button>
      </div>
    </div>`;
}

function buildHeader() {
  return `
    <header class="bg-white shadow-sm px-3 sm:px-6 py-3 flex items-center gap-2 sm:gap-4 flex-shrink-0">
      <!-- Mobile menu toggle -->
      <button id="open-sidebar" class="lg:hidden w-9 h-9 flex-shrink-0 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors">
        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>

      <div class="flex-1 relative hidden sm:block">
        <svg class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input type="text" placeholder="Search patients, doctors, appointments…"
          class="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent bg-gray-50"/>
      </div>
      <div class="flex-1 sm:hidden"></div>

      <!-- Add Patient -->
      <button id="open-add-patient" class="open-add-patient-btn bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium px-3 sm:px-4 py-2 rounded-xl flex items-center gap-2 transition-colors shadow-sm whitespace-nowrap flex-shrink-0">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
        </svg>
        <span class="hidden sm:inline">Add Patient</span>
      </button>

      <!-- Notification -->
      <div class="relative">
        <button id="notif-btn"
          class="relative w-9 h-9 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors flex-shrink-0">
          <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
          </svg>
          <span id="notif-badge" class="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">${NOTIF_UNREAD}</span>
        </button>
        ${buildNotifDropdown()}
      </div>

      <!-- Profile -->
      <div class="relative">
        <button id="profile-btn"
          class="w-9 h-9 bg-teal-100 hover:bg-teal-200 rounded-xl flex items-center justify-center transition-colors">
          <svg class="w-5 h-5 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>
        </button>
        ${buildProfileDropdown()}
      </div>
    </header>`;
}

// ─── Add Patient Modal ────────────────────────────────────────────────────────

function buildModal() {
  const field = (id, label, type = 'text', extra = '') =>
    `<div class="flex flex-col gap-1">
      <label for="${id}" class="text-xs font-medium text-gray-600">${label}</label>
      <input id="${id}" type="${type}" ${extra}
        class="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent bg-gray-50 placeholder-gray-300"/>
    </div>`;

  const select = (id, label, options) =>
    `<div class="flex flex-col gap-1">
      <label for="${id}" class="text-xs font-medium text-gray-600">${label}</label>
      <select id="${id}"
        class="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent bg-gray-50 text-gray-700">
        <option value="">— Select —</option>
        ${options.map(o => {
          const value = typeof o === 'string' ? o : o.value;
          const label = typeof o === 'string' ? o : o.label;
          const disabled = typeof o === 'object' && o.disabled ? ' disabled' : '';
          return `<option value="${value}"${disabled}>${label}</option>`;
        }).join('')}
      </select>
    </div>`;

  const wardOptions = () =>
    Object.keys(WARD_CAPACITY).map(name => {
      const free = wardAvailableBeds(name);
      return { value: name, label: free > 0 ? `${name} (${free} beds free)` : `${name} (Full)`, disabled: free === 0 };
    });

  return `
    <!-- Modal Backdrop -->
    <div id="modal-backdrop"
      class="hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex items-center justify-center p-4"
      style="animation: fadeIn 0.15s ease">
      <!-- Modal Panel -->
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">

        <!-- Modal Header -->
        <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 class="text-base font-bold text-gray-800">Add New Patient</h2>
            <p class="text-xs text-gray-400 mt-0.5">Fill in the patient's admission details</p>
          </div>
          <button id="close-modal"
            class="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors">
            <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Modal Body -->
        <div class="overflow-y-auto px-6 py-4">
          <form id="add-patient-form" class="space-y-4">

            <!-- Section: Personal Info -->
            <p class="text-xs font-semibold text-teal-700 uppercase tracking-widest">Personal Information</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${field('pt-name',     'Patient Name *',  'text', 'placeholder="Full name" required')}
              ${field('pt-dob',      'Date of Birth *', 'date', 'required')}
              ${select('pt-gender',  'Gender *', ['Male', 'Female', 'Other'])}
              ${field('pt-mobile',   'Mobile Number *', 'tel',  'placeholder="+1 000 000 0000" required')}
            </div>
            <div>
              <label for="pt-address" class="text-xs font-medium text-gray-600">Address</label>
              <textarea id="pt-address" rows="2" placeholder="Street, City, State, ZIP"
                class="mt-1 w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent bg-gray-50 placeholder-gray-300 resize-none"></textarea>
            </div>

            <!-- Section: Guardian -->
            <p class="text-xs font-semibold text-teal-700 uppercase tracking-widest pt-1">Guardian Details</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${field('pt-guardian-name',   'Guardian Name',   'text', 'placeholder="Full name"')}
              ${field('pt-guardian-mobile', 'Guardian Mobile', 'tel',  'placeholder="+1 000 000 0000"')}
            </div>

            <!-- Section: Admission -->
            <p class="text-xs font-semibold text-teal-700 uppercase tracking-widest pt-1">Admission Details</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${select('pt-department', 'Department *', ['Cardiology','Neurology','Orthopedics','Pediatrics','Oncology','General Medicine','Emergency','ICU','Gynecology','Dermatology'])}
              ${select('pt-doctor',     'Consultant Doctor *', ['Dr. Sarah Ahmed','Dr. James Wilson','Dr. Emily Chen','Dr. Robert Khan','Dr. Lisa Patel'])}
              ${select('pt-ward',       'Ward / Cabin', wardOptions())}
              ${field('pt-bed',         'Bed Number', 'text', 'placeholder="e.g. B-12"')}
              ${field('pt-admission-dt','Admission Date & Time *', 'datetime-local', 'required')}
              ${select('pt-admission-type', 'Admission Type *', ['Emergency','Planned','Day Care','Observation'])}
              ${select('pt-payment', 'Payment Method *', ['Cash','Insurance','Credit Card','Government Scheme','Corporate'])}
            </div>

          </form>
        </div>

        <!-- Modal Footer -->
        <div class="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <button id="cancel-modal"
            class="px-5 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">
            Cancel
          </button>
          <button type="submit" form="add-patient-form"
            class="px-5 py-2 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors shadow-sm flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Save Patient
          </button>
        </div>
      </div>
    </div>`;
}

// ─── Event wiring ─────────────────────────────────────────────────────────────

function wireEvents() {
  // ── Mobile sidebar ──
  const openSidebarBtn  = document.getElementById('open-sidebar');
  const closeSidebarBtn = document.getElementById('close-sidebar');
  const sidebarWrapper  = document.getElementById('sidebar-wrapper');
  const sidebarOverlay  = document.getElementById('sidebar-overlay');

  function openSidebar() {
    sidebarWrapper && sidebarWrapper.classList.remove('-translate-x-full');
    sidebarOverlay && sidebarOverlay.classList.remove('hidden');
  }
  function closeSidebar() {
    sidebarWrapper && sidebarWrapper.classList.add('-translate-x-full');
    sidebarOverlay && sidebarOverlay.classList.add('hidden');
  }

  openSidebarBtn  && openSidebarBtn.addEventListener('click', openSidebar);
  closeSidebarBtn && closeSidebarBtn.addEventListener('click', closeSidebar);
  sidebarOverlay  && sidebarOverlay.addEventListener('click', closeSidebar);
  sidebarWrapper  && sidebarWrapper.querySelectorAll('.nav-item').forEach(link =>
    link.addEventListener('click', closeSidebar)
  );

  // ── Modal ──
  const backdrop    = document.getElementById('modal-backdrop');
  const openBtns    = document.querySelectorAll('.open-add-patient-btn');
  const closeBtn    = document.getElementById('close-modal');
  const cancelBtn   = document.getElementById('cancel-modal');
  const form        = document.getElementById('add-patient-form');
  const wardSelect  = document.getElementById('pt-ward');
  const bedField    = document.getElementById('pt-bed');

  wardSelect && wardSelect.addEventListener('change', () => {
    const ward = wardSelect.value;
    bedField.value = ward ? wardNextAvailableBed(ward) : '';
  });

  function openModal()  { backdrop.classList.remove('hidden'); document.body.style.overflow = 'hidden'; }
  function closeModal() { backdrop.classList.add('hidden');    document.body.style.overflow = '';        }

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  closeBtn && closeBtn.addEventListener('click', closeModal);
  cancelBtn && cancelBtn.addEventListener('click', closeModal);
  backdrop && backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });

  form && form.addEventListener('submit', e => {
    e.preventDefault();
    // TODO: wire to backend
    alert('Patient saved successfully!');
    form.reset();
    closeModal();
  });

  // ── Notifications ──
  const notifBtn      = document.getElementById('notif-btn');
  const notifDropdown = document.getElementById('notif-dropdown');
  const markAllRead   = document.getElementById('mark-all-read');
  const badge         = document.getElementById('notif-badge');

  notifBtn && notifBtn.addEventListener('click', e => {
    e.stopPropagation();
    notifDropdown.classList.toggle('hidden');
    document.getElementById('profile-dropdown').classList.add('hidden');
  });

  markAllRead && markAllRead.addEventListener('click', () => {
    badge.classList.add('hidden');
    document.querySelectorAll('#notif-dropdown .bg-blue-50\\/40').forEach(el => el.classList.remove('bg-blue-50/40'));
    document.querySelectorAll('#notif-dropdown .bg-teal-500').forEach(el => el.remove());
  });

  // ── Profile ──
  const profileBtn      = document.getElementById('profile-btn');
  const profileDropdown = document.getElementById('profile-dropdown');

  profileBtn && profileBtn.addEventListener('click', e => {
    e.stopPropagation();
    profileDropdown.classList.toggle('hidden');
    notifDropdown.classList.add('hidden');
  });

  // ── Close dropdowns on outside click ──
  document.addEventListener('click', () => {
    notifDropdown   && notifDropdown.classList.add('hidden');
    profileDropdown && profileDropdown.classList.add('hidden');
  });

  // ── Escape key closes everything ──
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      closeSidebar();
      notifDropdown   && notifDropdown.classList.add('hidden');
      profileDropdown && profileDropdown.classList.add('hidden');
    }
  });
}

// ─── Init ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  const sidebarSlot = document.getElementById('sidebar-slot');
  const headerSlot  = document.getElementById('header-slot');

  if (sidebarSlot) sidebarSlot.innerHTML = buildSidebar();
  if (headerSlot)  headerSlot.innerHTML  = buildHeader();

  // Inject modal into body
  const modalWrapper = document.createElement('div');
  modalWrapper.innerHTML = buildModal();
  document.body.appendChild(modalWrapper);

  wireEvents();
});
