
import { useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useDemo } from '@/lib/demo-store'

export const Route = createFileRoute('/app/account')({
  component: AccountPage,
})

function AccountPage() {
  const { session, updateProfile, logout } = useDemo()
  const navigate = useNavigate()

  const [name, setName] = useState(session?.name ?? '')
  const [identifier, setIdentifier] = useState(session?.identifier ?? '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSave = () => {
    setMessage('')
    setError('')

    if (!name.trim() || !identifier.trim()) {
      setError('Please fill in all fields.')
      return
    }

    updateProfile(name.trim(), identifier.trim())
    setMessage('Profile updated successfully.')
  }

  const handleLogout = () => {
    logout()
    navigate({ to: '/login' })
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 p-4 sm:p-6">
      <div>
        <p className="text-sm font-medium text-emerald-600">Settings</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Account Settings
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your profile and account session.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Update the name and contact information shown in your demo profile.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email or Mobile
            </label>
            <input
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter email or mobile"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleSave}
              className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Save Changes
            </button>

            {message && (
              <p className="text-sm font-medium text-emerald-600">
                {message}
              </p>
            )}

            {error && (
              <p className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Account Information
        </h2>

        <div className="mt-4 divide-y divide-slate-100">
          <div className="flex items-center justify-between gap-4 py-3">
            <span className="text-sm text-slate-500">Account Type</span>
            <span className="text-sm font-medium text-slate-800">
              {session?.mode === 'demo' ? 'Demo Account' : 'Local Account'}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 py-3">
            <span className="text-sm text-slate-500">Session Status</span>
            <span className="text-sm font-medium text-emerald-600">
              Active
            </span>
          </div>
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-500">
          This is a browser-based prototype. Profile changes update the
          current session and are not synced to a cloud account.
        </p>
      </section>

      <section className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Sign Out
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Sign out of your current MediRecord session on this browser.
        </p>

        <button
          onClick={handleLogout}
          className="mt-4 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          Log Out
        </button>
      </section>
    </div>
  )
}
