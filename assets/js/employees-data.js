/**
 * employees-data.js — Shared employee records.
 * Replace with a real API fetch when backend is ready.
 */
const EMPLOYEES = [
  {
    id: 'EMP-001', name: 'Dr. Sarah Ahmed',    role: 'Cardiologist',       department: 'Cardiology',
    gender: 'Female', mobile: '+1 (555) 201-4832', email: 'sarah.ahmed@medicare.com',
    joinDate: '2018-03-10', shift: 'Morning', salary: 12000, status: 'Active',
  },
  {
    id: 'EMP-002', name: 'Dr. James Wilson',   role: 'Neurologist',        department: 'Neurology',
    gender: 'Male',   mobile: '+1 (555) 307-9910', email: 'james.wilson@medicare.com',
    joinDate: '2016-07-22', shift: 'Morning', salary: 14000, status: 'Active',
  },
  {
    id: 'EMP-003', name: 'Dr. Emily Chen',     role: 'Orthopedic Surgeon', department: 'Orthopedics',
    gender: 'Female', mobile: '+1 (555) 412-6650', email: 'emily.chen@medicare.com',
    joinDate: '2019-01-15', shift: 'Morning', salary: 13000, status: 'Active',
  },
  {
    id: 'EMP-004', name: 'Dr. Robert Khan',    role: 'Oncologist',         department: 'Oncology',
    gender: 'Male',   mobile: '+1 (555) 519-3321', email: 'robert.khan@medicare.com',
    joinDate: '2014-09-05', shift: 'Morning', salary: 15000, status: 'Active',
  },
  {
    id: 'EMP-005', name: 'Dr. Lisa Patel',     role: 'Gynecologist',       department: 'Gynecology',
    gender: 'Female', mobile: '+1 (555) 623-7745', email: 'lisa.patel@medicare.com',
    joinDate: '2017-05-20', shift: 'Morning', salary: 13500, status: 'Active',
  },
  {
    id: 'EMP-006', name: 'Angela Moore',       role: 'Head Nurse',         department: 'General Medicine',
    gender: 'Female', mobile: '+1 (555) 734-2211', email: 'angela.moore@medicare.com',
    joinDate: '2015-11-03', shift: 'Morning', salary: 5500, status: 'Active',
  },
  {
    id: 'EMP-007', name: 'Carlos Rivera',      role: 'Nurse',              department: 'ICU',
    gender: 'Male',   mobile: '+1 (555) 845-9988', email: 'carlos.rivera@medicare.com',
    joinDate: '2020-02-18', shift: 'Night',   salary: 4800, status: 'Active',
  },
  {
    id: 'EMP-008', name: 'Priya Nair',         role: 'Nurse',              department: 'Pediatrics',
    gender: 'Female', mobile: '+1 (555) 956-1123', email: 'priya.nair@medicare.com',
    joinDate: '2021-06-10', shift: 'Evening', salary: 4600, status: 'Active',
  },
  {
    id: 'EMP-009', name: 'Mohammed Al-Farsi',  role: 'Lab Technician',     department: 'Pathology',
    gender: 'Male',   mobile: '+1 (555) 067-4456', email: 'mohammed.farsi@medicare.com',
    joinDate: '2019-08-27', shift: 'Morning', salary: 4000, status: 'Active',
  },
  {
    id: 'EMP-010', name: 'Jessica Turner',     role: 'Pharmacist',         department: 'Pharmacy',
    gender: 'Female', mobile: '+1 (555) 178-8832', email: 'jessica.turner@medicare.com',
    joinDate: '2018-12-01', shift: 'Morning', salary: 5200, status: 'Active',
  },
  {
    id: 'EMP-011', name: 'David Kim',          role: 'Radiologist',        department: 'Radiology',
    gender: 'Male',   mobile: '+1 (555) 289-7745', email: 'david.kim@medicare.com',
    joinDate: '2020-04-15', shift: 'Morning', salary: 9500, status: 'On Leave',
  },
  {
    id: 'EMP-012', name: 'Linda Brooks',       role: 'Receptionist',       department: 'Administration',
    gender: 'Female', mobile: '+1 (555) 390-6618', email: 'linda.brooks@medicare.com',
    joinDate: '2022-01-09', shift: 'Morning', salary: 3200, status: 'Active',
  },
  {
    id: 'EMP-013', name: 'Samuel Owusu',       role: 'Nurse',              department: 'Emergency',
    gender: 'Male',   mobile: '+1 (555) 401-5509', email: 'samuel.owusu@medicare.com',
    joinDate: '2021-09-20', shift: 'Night',   salary: 4700, status: 'Active',
  },
  {
    id: 'EMP-014', name: 'Hana Yoshida',       role: 'Physiotherapist',    department: 'Rehabilitation',
    gender: 'Female', mobile: '+1 (555) 512-4423', email: 'hana.yoshida@medicare.com',
    joinDate: '2020-07-11', shift: 'Evening', salary: 5000, status: 'Active',
  },
  {
    id: 'EMP-015', name: 'Thomas Brown',       role: 'Accountant',         department: 'Finance',
    gender: 'Male',   mobile: '+1 (555) 623-3314', email: 'thomas.brown@medicare.com',
    joinDate: '2017-03-28', shift: 'Morning', salary: 4500, status: 'Active',
  },
  {
    id: 'EMP-016', name: 'Fatima Al-Hassan',   role: 'Nurse',              department: 'Cardiology',
    gender: 'Female', mobile: '+1 (555) 734-2205', email: 'fatima.hassan@medicare.com',
    joinDate: '2023-02-14', shift: 'Evening', salary: 4400, status: 'Active',
  },
  {
    id: 'EMP-017', name: 'Ryan Mitchell',      role: 'IT Support',         department: 'Administration',
    gender: 'Male',   mobile: '+1 (555) 845-1196', email: 'ryan.mitchell@medicare.com',
    joinDate: '2022-10-03', shift: 'Morning', salary: 3800, status: 'Inactive',
  },
  {
    id: 'EMP-018', name: 'Aisha Mohammed',     role: 'Lab Technician',     department: 'Pathology',
    gender: 'Female', mobile: '+1 (555) 956-0087', email: 'aisha.mohammed@medicare.com',
    joinDate: '2023-05-22', shift: 'Morning', salary: 3900, status: 'Active',
  },
  {
    id: 'EMP-019', name: 'Marcus Bell',        role: 'Ward Boy',           department: 'General Medicine',
    gender: 'Male',   mobile: '+1 (555) 273-6641', email: 'marcus.bell@medicare.com',
    joinDate: '2022-04-12', shift: 'Morning', salary: 2800, status: 'Active',
  },
  {
    id: 'EMP-020', name: 'Rahul Verma',        role: 'Ward Boy',           department: 'ICU',
    gender: 'Male',   mobile: '+1 (555) 384-7752', email: 'rahul.verma@medicare.com',
    joinDate: '2021-11-08', shift: 'Night',   salary: 2900, status: 'Active',
  },
  {
    id: 'EMP-021', name: 'Kevin Osei',         role: 'Ward Boy',           department: 'Emergency',
    gender: 'Male',   mobile: '+1 (555) 495-8863', email: 'kevin.osei@medicare.com',
    joinDate: '2023-01-30', shift: 'Evening', salary: 2750, status: 'Active',
  },
];
