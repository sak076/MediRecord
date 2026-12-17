// All sample data used by the interactive demo lives here.
// Every name, value and date is fictional and exists only to demonstrate the product.
import type { DemoData } from './types'

export const RECORD_CATEGORIES = [
  'Lab Report',
  'Imaging',
  'Discharge Summary',
  'Vaccination',
  'Consultation Note',
  'Other',
] as const

export const RELATIONS = ['Self', 'Spouse', 'Father', 'Mother', 'Son', 'Daughter', 'Brother', 'Sister', 'Grandparent', 'Other'] as const

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'] as const

export const LABELS_HI: Record<string, string> = {
  'Lab Report': 'लैब रिपोर्ट',
  Imaging: 'इमेजिंग',
  'Discharge Summary': 'डिस्चार्ज सारांश',
  Vaccination: 'टीकाकरण',
  'Consultation Note': 'परामर्श नोट',
  Other: 'अन्य',
  Self: 'स्वयं',
  Spouse: 'जीवनसाथी',
  Father: 'पिता',
  Mother: 'माता',
  Son: 'बेटा',
  Daughter: 'बेटी',
  Brother: 'भाई',
  Sister: 'बहन',
  Grandparent: 'दादा/दादी',
  Unknown: 'अज्ञात',
}

export function seedData(): DemoData {
  return {
    version: 1,
    members: [
      { id: 'm-self', name: 'Riya Sharma', relation: 'Self', age: 34, bloodGroup: 'B+', notes: '' },
      { id: 'm-father', name: 'Suresh Sharma', relation: 'Father', age: 64, bloodGroup: 'O+', notes: 'Regular BP check-ups' },
      { id: 'm-mother', name: 'Meena Sharma', relation: 'Mother', age: 60, bloodGroup: 'B+', notes: '' },
      { id: 'm-son', name: 'Kabir Sharma', relation: 'Son', age: 8, bloodGroup: 'B+', notes: 'Vaccination schedule tracked' },
    ],
    records: [
      { id: 'r1', title: 'Complete Blood Count', category: 'Lab Report', memberId: 'm-self', date: '2026-11-18', facility: 'Sample Diagnostics Lab', notes: 'Routine annual check-up', fileName: 'cbc-nov-2026.pdf' },
      { id: 'r2', title: 'Lipid Profile', category: 'Lab Report', memberId: 'm-father', date: '2026-10-02', facility: 'Sample Diagnostics Lab', notes: '', fileName: 'lipid-profile.pdf' },
      { id: 'r3', title: 'Chest X-Ray', category: 'Imaging', memberId: 'm-father', date: '2026-08-21', facility: 'City Care Hospital (sample)', notes: 'Advised by physician', fileName: 'xray-chest.jpg' },
      { id: 'r4', title: 'MMR Booster', category: 'Vaccination', memberId: 'm-son', date: '2026-06-12', facility: 'Little Steps Clinic (sample)', notes: 'Next dose as per paediatrician' },
      { id: 'r5', title: 'Thyroid Profile', category: 'Lab Report', memberId: 'm-mother', date: '2026-09-15', facility: 'Sample Diagnostics Lab', notes: '' },
    ],
    prescriptions: [
      { id: 'p1', memberId: 'm-father', doctor: 'Dr. A. Verma (sample)', clinic: 'City Care Hospital (sample)', date: '2026-10-05', purpose: 'Blood pressure follow-up', medicines: 'Medicine A 5 mg — once daily\nMedicine B 10 mg — after dinner', notes: 'Review after 3 months' },
      { id: 'p2', memberId: 'm-self', doctor: 'Dr. N. Rao (sample)', clinic: 'Wellness Clinic (sample)', date: '2026-11-20', purpose: 'Vitamin supplement', medicines: 'Vitamin D3 60K — once a week', notes: '' },
      { id: 'p3', memberId: 'm-son', doctor: 'Dr. P. Iyer (sample)', clinic: 'Little Steps Clinic (sample)', date: '2026-12-01', purpose: 'Seasonal cold', medicines: 'Syrup C 5 ml — twice daily for 5 days', notes: '' },
    ],
    medicines: [
      { id: 'd1', name: 'Medicine A', dosage: '5 mg', memberId: 'm-father', frequency: 'once', times: ['08:00'], active: true, notes: 'Before breakfast' },
      { id: 'd2', name: 'Medicine B', dosage: '10 mg', memberId: 'm-father', frequency: 'once', times: ['21:00'], active: true, notes: 'After dinner' },
      { id: 'd3', name: 'Vitamin D3', dosage: '1 sachet', memberId: 'm-self', frequency: 'once', times: ['09:00'], active: true, notes: 'With milk' },
      { id: 'd4', name: 'Syrup C', dosage: '5 ml', memberId: 'm-son', frequency: 'twice', times: ['08:30', '20:30'], active: true, notes: '' },
      { id: 'd5', name: 'Calcium tablet', dosage: '500 mg', memberId: 'm-mother', frequency: 'once', times: ['13:30'], active: false, notes: 'Paused by user' },
    ],
    doseLog: {},
    activity: [
      { id: 'a1', kind: 'record', action: 'added', label: 'Complete Blood Count', at: Date.now() - 1000 * 60 * 60 * 26 },
      { id: 'a2', kind: 'prescription', action: 'added', label: 'Dr. P. Iyer (sample)', at: Date.now() - 1000 * 60 * 60 * 50 },
      { id: 'a3', kind: 'member', action: 'updated', label: 'Kabir Sharma', at: Date.now() - 1000 * 60 * 60 * 75 },
    ],
    emergency: {
      name: 'Riya Sharma',
      bloodGroup: 'B+',
      allergies: 'Penicillin (sample)',
      contactName: 'Suresh Sharma (Father)',
      contactPhone: '+91 90000 00000',
      notes: 'Sample note: carries an inhaler while travelling.',
    },
    privacy: {
      memberVisibility: { 'm-self': 'full', 'm-father': 'full', 'm-mother': 'limited', 'm-son': 'limited' },
      showEmergencyOnLock: true,
      hideRecordNotes: false,
      maskContactNumber: true,
      autoLogout: '30',
      usageAnalytics: false,
    },
  }
}

// Two sample reports used by the Report Comparison screen.
export const SAMPLE_REPORTS = {
  previous: { label: 'Annual check-up', date: '2026-05-14', lab: 'Sample Diagnostics Lab' },
  recent: { label: 'Annual check-up', date: '2026-11-18', lab: 'Sample Diagnostics Lab' },
}

export const SAMPLE_METRICS = [
  { key: 'hb', name: 'Haemoglobin', unit: 'g/dL', range: '12.0 – 15.5', previous: 12.4, recent: 12.9, history: [12.1, 12.4, 12.6, 12.9] },
  { key: 'glucose', name: 'Fasting glucose', unit: 'mg/dL', range: '70 – 100', previous: 96, recent: 92, history: [98, 96, 94, 92] },
  { key: 'chol', name: 'Total cholesterol', unit: 'mg/dL', range: 'below 200', previous: 188, recent: 179, history: [194, 188, 183, 179] },
  { key: 'vitd', name: 'Vitamin D', unit: 'ng/mL', range: '30 – 100', previous: 24, recent: 31, history: [22, 24, 28, 31] },
  { key: 'tsh', name: 'TSH', unit: 'µIU/mL', range: '0.4 – 4.0', previous: 2.1, recent: 2.3, history: [2.0, 2.1, 2.2, 2.3] },
]

export const HISTORY_DATES = ['2025-11-10', '2026-05-14', '2026-08-20', '2026-11-18']
