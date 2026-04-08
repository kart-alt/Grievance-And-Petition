import { useState, useEffect } from 'react'
import { Bell, Lock, User, Save, X } from 'lucide-react'

export const SettingsPage = ({ user }) => {
  const [settings, setSettings] = useState({
    notifications: {
      emailAlerts: true,
      pushNotifications: true,
      smsAlerts: false,
      weeklyReports: true
    },
    privacy: {
      showProfile: true,
      publicGrievances: false,
      allowComments: true
    },
    profile: {
      name: user?.name || '',
      email: user?.email || '',
      department: user?.department || '',
      phone: user?.phone || ''
    }
  })

  const [saved, setSaved] = useState(false)
  const [activeTab, setActiveTab] = useState('notifications')

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('userSettings')
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings))
      } catch (e) {
        console.error('Failed to load settings:', e)
      }
    }
  }, [])

  const handleNotificationChange = (key) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key]
      }
    }))
    setSaved(false)
  }

  const handlePrivacyChange = (key) => {
    setSettings(prev => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [key]: !prev.privacy[key]
      }
    }))
    setSaved(false)
  }

  const handleProfileChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        [key]: value
      }
    }))
    setSaved(false)
  }

  const handleSave = () => {
    localStorage.setItem('userSettings', JSON.stringify(settings))
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const ToggleSetting = ({ label, checked, onChange, description }) => (
    <div className="flex items-start justify-between p-4 hover:bg-[#1C2333] rounded-lg transition-colors">
      <div className="flex-1">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={checked}
            onChange={onChange}
            className="w-4 h-4 rounded border-[#2A3444] bg-[#0D1117] cursor-pointer accent-[#F59E0B]"
          />
          <span className="text-[#E6EDF3] font-medium">{label}</span>
        </label>
        {description && <p className="text-[#7D8590] text-sm mt-1 ml-7">{description}</p>}
      </div>
    </div>
  )

  const InputField = ({ label, value, onChange, type = 'text', disabled = false }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-[#E6EDF3] mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full bg-[#0D1117] border border-[#2A3444] rounded-lg px-3 py-2 text-[#E6EDF3] placeholder-[#7D8590] focus:outline-none focus:border-[#F59E0B] transition-colors ${
          disabled ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      />
    </div>
  )

  const TabButton = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-6 py-3 font-medium rounded-lg transition-colors ${
        activeTab === id
          ? 'bg-[#1C2333] border-b-2 border-b-[#F59E0B] text-[#E6EDF3]'
          : 'text-[#7D8590] hover:text-[#E6EDF3]'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  )

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#E6EDF3] mb-2">Settings</h1>
        <p className="text-[#7D8590]">Manage your account preferences and notification settings</p>
      </div>

      {/* Save Notification */}
      {saved && (
        <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-green-500" />
          <span className="text-green-400 text-sm">Settings saved successfully</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-[#2A3444] overflow-x-auto">
        <TabButton id="notifications" label="Notifications" icon={Bell} />
        <TabButton id="privacy" label="Privacy" icon={Lock} />
        <TabButton id="profile" label="Profile" icon={User} />
      </div>

      {/* Content */}
      <div className="bg-[#161B22] rounded-lg border border-[#2A3444]">
        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="p-6 space-y-2">
            <h2 className="text-lg font-semibold text-[#E6EDF3] mb-6">Notification Preferences</h2>
            <ToggleSetting
              label="Email Alerts"
              checked={settings.notifications.emailAlerts}
              onChange={() => handleNotificationChange('emailAlerts')}
              description="Receive email notifications for grievance updates"
            />
            <ToggleSetting
              label="Push Notifications"
              checked={settings.notifications.pushNotifications}
              onChange={() => handleNotificationChange('pushNotifications')}
              description="Get instant push notifications on your device"
            />
            <ToggleSetting
              label="SMS Alerts"
              checked={settings.notifications.smsAlerts}
              onChange={() => handleNotificationChange('smsAlerts')}
              description="Receive SMS messages for urgent updates"
            />
            <ToggleSetting
              label="Weekly Reports"
              checked={settings.notifications.weeklyReports}
              onChange={() => handleNotificationChange('weeklyReports')}
              description="Get a summary report every week"
            />
          </div>
        )}

        {/* Privacy Tab */}
        {activeTab === 'privacy' && (
          <div className="p-6 space-y-2">
            <h2 className="text-lg font-semibold text-[#E6EDF3] mb-6">Privacy Settings</h2>
            <ToggleSetting
              label="Public Profile"
              checked={settings.privacy.showProfile}
              onChange={() => handlePrivacyChange('showProfile')}
              description="Allow others to see your profile information"
            />
            <ToggleSetting
              label="Public Grievances"
              checked={settings.privacy.publicGrievances}
              onChange={() => handlePrivacyChange('publicGrievances')}
              description="Make your grievances visible to other users"
            />
            <ToggleSetting
              label="Allow Comments"
              checked={settings.privacy.allowComments}
              onChange={() => handlePrivacyChange('allowComments')}
              description="Let others comment on your grievances"
            />
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="p-6">
            <h2 className="text-lg font-semibold text-[#E6EDF3] mb-6">Profile Information</h2>
            <InputField
              label="Full Name"
              value={settings.profile.name}
              onChange={(e) => handleProfileChange('name', e.target.value)}
              disabled={true}
            />
            <InputField
              label="Email Address"
              type="email"
              value={settings.profile.email}
              onChange={(e) => handleProfileChange('email', e.target.value)}
              disabled={true}
            />
            <InputField
              label="Department"
              value={settings.profile.department}
              onChange={(e) => handleProfileChange('department', e.target.value)}
            />
            <InputField
              label="Phone Number"
              type="tel"
              value={settings.profile.phone}
              onChange={(e) => handleProfileChange('phone', e.target.value)}
            />
            <p className="text-sm text-[#7D8590] mt-4">
              Note: Email and name are managed by administrators. Contact support to update these fields.
            </p>
          </div>
        )}
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-3 mt-8">
        <button
          onClick={() => window.history.back()}
          className="px-6 py-3 bg-[#1C2333] hover:bg-[#2A3444] text-[#7D8590] rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <X size={18} />
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="px-6 py-3 bg-gradient-to-r from-[#F59E0B] to-[#3B82F6] hover:opacity-90 text-white rounded-lg font-medium transition-opacity flex items-center gap-2"
        >
          <Save size={18} />
          Save Settings
        </button>
      </div>
    </div>
  )
}
