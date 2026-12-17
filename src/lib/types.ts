export type Member = {
  id: string
  name: string
  relation: string
  age: number | ''
  bloodGroup: string
  notes: string
}

export type MedRecord = {
  id: string
  title: string
  category: string
  memberId: string
  date: string
  facility: string
  notes: string
  fileName?: string
}

export type Prescription = {
  id: string
  memberId: string
  doctor: string
  clinic: string
  date: string
  purpose: string
  medicines: string
  notes: string
}

export type Frequency = 'once' | 'twice' | 'thrice' | 'custom'

export type Medicine = {
  id: string
  name: string
  dosage: string
  memberId: string
  frequency: Frequency
  times: string[]
  active: boolean
  notes: string
}

export type ActivityKind = 'record' | 'prescription' | 'medicine' | 'member' | 'emergency' | 'settings' | 'dose'
export type ActivityAction = 'added' | 'updated' | 'deleted' | 'completed' | 'undone'

export type Activity = {
  id: string
  kind: ActivityKind
  action: ActivityAction
  label: string
  at: number
}

export type EmergencyCard = {
  name: string
  bloodGroup: string
  allergies: string
  contactName: string
  contactPhone: string
  notes: string
}

export type Visibility = 'full' | 'limited' | 'hidden'

export type PrivacySettings = {
  memberVisibility: Record<string, Visibility>
  showEmergencyOnLock: boolean
  hideRecordNotes: boolean
  maskContactNumber: boolean
  autoLogout: '15' | '30' | 'never'
  usageAnalytics: boolean
}

export type DemoData = {
  version: number
  members: Member[]
  records: MedRecord[]
  prescriptions: Prescription[]
  medicines: Medicine[]
  /** date (YYYY-MM-DD) -> list of `${medicineId}@${time}` marked as taken */
  doseLog: Record<string, string[]>
  activity: Activity[]
  emergency: EmergencyCard
  privacy: PrivacySettings
}

export type Session = {
  name: string
  identifier: string
  mode: 'demo' | 'local'
  since: number
}
