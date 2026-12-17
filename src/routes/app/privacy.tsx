
import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useDemo } from '@/lib/demo-store'
import type { PrivacySettings, Visibility } from '@/lib/types'

export const Route = createFileRoute('/app/privacy')({
  component: PrivacyPage,
})

function PrivacyPage() {
  const { data, savePrivacy } = useDemo()
  const [settings, setSettings] = useState<PrivacySettings>(data.privacy)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setSettings(data.privacy)
  }, [data.privacy])

  const updateSetting = <K extends keyof PrivacySettings>(
    key: K,
    value: PrivacySettings[K],
  ) => {
    setSettings((current) => ({
      ...current,
      [key]: value,
    }))
    setSaved(false)
  }

  const updateMemberVisibility = (memberId: string, value: Visibility) => {
    setSettings((current) => ({
      ...current,
      memberVisibility: {
        ...current.memberVisibility,
        [memberId]: value,
      },
    }))
    setSaved(false)
  }

  const handleSave = () => {
    savePrivacy(settings)
    setSaved(true)
  }

  const toggleClass =
    'h-5 w-5 accent-emerald-600 cursor-pointer'

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-10">
      <div>
        <p className="text-sm font-medium text-emerald-600">
          Settings
        </p>
        <h1 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
          Privacy Settings
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Manage how your health information is displayed in this demo.
        </p>
      </div>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Family Member Visibility
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Choose the visibility level for each family member.
        </p>

        <div className="mt-4 divide-y divide-gray-100 dark:divide-gray-800">
          {data.members.map((member) => (
            <div
              key={member.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {member.name}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {member.relation}
                </p>
              </div>

              <select
                value={settings.memberVisibility[member.id] ?? 'full'}
                onChange={(e) =>
                  updateMemberVisibility(
                    member.id,
                    e.target.value as Visibility,
                  )
                }
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-emerald-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
              >
                <option value="full">Full access</option>
                <option value="limited">Limited access</option>
                <option value="hidden">Hidden</option>
              </select>
            </div>
          ))}

          {data.members.length === 0 && (
            <p className="py-4 text-sm text-gray-500">
              No family members added yet.
            </p>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Privacy Controls
        </h2>

        <div className="mt-4 space-y-5">
          <label className="flex cursor-pointer items-start justify-between gap-4">
            <span>
              <span className="block font-medium text-gray-800 dark:text-gray-200">
                Show emergency card on lock screen
              </span>
              <span className="mt-1 block text-sm text-gray-500">
                Allow emergency information to be displayed.
              </span>
            </span>
            <input
              type="checkbox"
              className={toggleClass}
              checked={settings.showEmergencyOnLock}
              onChange={(e) =>
                updateSetting('showEmergencyOnLock', e.target.checked)
              }
            />
          </label>

          <label className="flex cursor-pointer items-start justify-between gap-4">
            <span>
              <span className="block font-medium text-gray-800 dark:text-gray-200">
                Hide medical record notes
              </span>
              <span className="mt-1 block text-sm text-gray-500">
                Hide notes when displaying medical records.
              </span>
            </span>
            <input
              type="checkbox"
              className={toggleClass}
              checked={settings.hideRecordNotes}
              onChange={(e) =>
                updateSetting('hideRecordNotes', e.target.checked)
              }
            />
          </label>

          <label className="flex cursor-pointer items-start justify-between gap-4">
            <span>
              <span className="block font-medium text-gray-800 dark:text-gray-200">
                Mask contact number
              </span>
              <span className="mt-1 block text-sm text-gray-500">
                Display a masked contact number where supported.
              </span>
            </span>
            <input
              type="checkbox"
              className={toggleClass}
              checked={settings.maskContactNumber}
              onChange={(e) =>
                updateSetting('maskContactNumber', e.target.checked)
              }
            />
          </label>

          <label className="flex cursor-pointer items-start justify-between gap-4">
            <span>
              <span className="block font-medium text-gray-800 dark:text-gray-200">
                Usage analytics
              </span>
              <span className="mt-1 block text-sm text-gray-500">
                Allow demo usage analytics preferences.
              </span>
            </span>
            <input
              type="checkbox"
              className={toggleClass}
              checked={settings.usageAnalytics}
              onChange={(e) =>
                updateSetting('usageAnalytics', e.target.checked)
              }
            />
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Automatic Logout
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Choose when the demo session should automatically log out.
        </p>

        <select
          value={settings.autoLogout}
          onChange={(e) =>
            updateSetting(
              'autoLogout',
              e.target.value as PrivacySettings['autoLogout'],
            )
          }
          className="mt-4 w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm text-gray-800 outline-none focus:border-emerald-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white sm:max-w-xs"
        >
          <option value="15">After 15 minutes</option>
          <option value="30">After 30 minutes</option>
          <option value="never">Never</option>
        </select>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Save Privacy Settings
        </button>

        {saved && (
          <p className="text-sm font-medium text-emerald-600">
            Settings saved successfully!
          </p>
        )}
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
        <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
          Demo Privacy Notice
        </p>
        <p className="mt-1 text-sm text-amber-700 dark:text-amber-400">
          These settings are stored locally in this browser demo.
          They do not provide real account-level security, encryption,
          or cloud synchronization.
        </p>
      </div>
    </div>
  )
}
