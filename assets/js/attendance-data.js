/**
 * attendance-data.js — Daily attendance generator for all employees.
 * Replace with a real API fetch when backend is ready.
 */

const ATTENDANCE_STATUSES = ['Present', 'Late', 'Half Day', 'On Leave', 'Absent'];

// In-memory cache of edits so admin changes persist while switching dates in-session.
// Keyed by `${date}_${empId}`.
const ATTENDANCE_OVERRIDES = {};

function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 1103515245 + 12345) >>> 0;
    return (s >>> 8) / 0xFFFFFF;
  };
}

function minutesToTime(mins) {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`;
}

const SHIFT_WINDOW = {
  Morning: { start: 8 * 60,  end: 16 * 60 },
  Evening: { start: 16 * 60, end: 24 * 60 },
  Night:   { start: 0,       end: 8 * 60 },
};

function buildAttendanceRecord(emp, date, rand) {
  const window = SHIFT_WINDOW[emp.shift] || SHIFT_WINDOW.Morning;
  const roll = rand();

  let status;
  if (emp.status === 'On Leave' && roll < 0.6) status = 'On Leave';
  else if (roll < 0.06) status = 'Absent';
  else if (roll < 0.12) status = 'On Leave';
  else if (roll < 0.22) status = 'Late';
  else if (roll < 0.30) status = 'Half Day';
  else status = 'Present';

  let checkIn = null, checkOut = null, hours = 0;
  if (status === 'Present' || status === 'Late' || status === 'Half Day') {
    const lateOffset = status === 'Late' ? 15 + Math.floor(rand() * 45) : Math.floor(rand() * 10);
    checkIn = window.start + lateOffset;
    const shiftLength = status === 'Half Day' ? 4 * 60 : (8 * 60 - Math.floor(rand() * 20));
    checkOut = checkIn + shiftLength;
    hours = Math.round((shiftLength / 60) * 10) / 10;
  }

  return {
    empId: emp.id,
    date,
    status,
    checkIn: checkIn !== null ? minutesToTime(checkIn) : '—',
    checkOut: checkOut !== null ? minutesToTime(checkOut) : '—',
    hours,
  };
}

function getAttendanceForDate(date) {
  return EMPLOYEES.map(emp => {
    const key = `${date}_${emp.id}`;
    if (ATTENDANCE_OVERRIDES[key]) return { ...ATTENDANCE_OVERRIDES[key] };
    const rand = seededRandom(hashSeed(key));
    return buildAttendanceRecord(emp, date, rand);
  });
}

function setAttendanceOverride(date, empId, patch) {
  const key = `${date}_${empId}`;
  const emp = EMPLOYEES.find(e => e.id === empId);
  const current = ATTENDANCE_OVERRIDES[key] || buildAttendanceRecord(emp, date, seededRandom(hashSeed(key)));
  ATTENDANCE_OVERRIDES[key] = { ...current, ...patch };
}

function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

// Returns one record per day of the given month for a single employee.
// Days after today or before the employee's join date have status: null.
function getEmployeeMonthAttendance(empId, year, month) {
  const emp = EMPLOYEES.find(e => e.id === empId);
  const numDays = daysInMonth(year, month);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const joinDate = new Date(emp.joinDate);

  const records = [];
  for (let d = 1; d <= numDays; d++) {
    const dateObj = new Date(year, month, d);
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

    if (dateObj > today || dateObj < joinDate) {
      records.push({
        empId, date: dateStr, status: null,
        checkIn: '—', checkOut: '—', hours: 0,
        future: dateObj > today, beforeJoin: dateObj < joinDate,
      });
      continue;
    }

    const key = `${dateStr}_${empId}`;
    const record = ATTENDANCE_OVERRIDES[key]
      ? { ...ATTENDANCE_OVERRIDES[key] }
      : buildAttendanceRecord(emp, dateStr, seededRandom(hashSeed(key)));
    records.push({ ...record, future: false, beforeJoin: false });
  }
  return records;
}
