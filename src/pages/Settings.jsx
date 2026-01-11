import { useState, useEffect } from 'react'
import { Save, Clock, MessageSquare, GitBranch, AlertCircle } from 'lucide-react'

function Settings({ user }) {
  const [settings, setSettings] = useState({
    repoName: 'daily-contributions',
    minCommits: 3,
    maxCommits: 8,
    scheduleTime: '22:30',
    timezone: 'Africa/Nairobi',
    commitMessages: [
      'Update README',
      'Fix typo',
      'Minor update',
      'Code cleanup',
      'Update documentation',
      'Refactor code',
      'Bug fix',
      'Add comments'
    ],
    enabled: true
  })

  const [saved, setSaved] = useState(false)

  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('automation_settings')
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }, [])

  const handleSave = () => {
    localStorage.setItem('automation_settings', JSON.stringify(settings))
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const addCommitMessage = () => {
    const message = prompt('Enter new commit message:')
    if (message && message.trim()) {
      setSettings({
        ...settings,
        commitMessages: [...settings.commitMessages, message.trim()]
      })
    }
  }

  const removeCommitMessage = (index) => {
    const newMessages = settings.commitMessages.filter((_, i) => i !== index)
    setSettings({ ...settings, commitMessages: newMessages })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400">
          Customize your GitHub automation preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* Repository Settings */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <GitBranch className="w-5 h-5" />
            <span>Repository Settings</span>
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Automation Repository Name
              </label>
              <input
                type="text"
                value={settings.repoName}
                onChange={(e) => setSettings({ ...settings, repoName: e.target.value })}
                className="input-field w-full"
              />
              <p className="text-xs text-gray-500 mt-1">
                Repository: github.com/{user.login}/{settings.repoName}
              </p>
            </div>
          </div>
        </div>

        {/* Commit Settings */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <MessageSquare className="w-5 h-5" />
            <span>Commit Settings</span>
          </h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Min Commits per Day
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={settings.minCommits}
                  onChange={(e) => setSettings({ ...settings, minCommits: parseInt(e.target.value) })}
                  className="input-field w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  Max Commits per Day
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={settings.maxCommits}
                  onChange={(e) => setSettings({ ...settings, maxCommits: parseInt(e.target.value) })}
                  className="input-field w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Commit Messages
              </label>
              <div className="space-y-2 mb-3">
                {settings.commitMessages.map((msg, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="flex-1 bg-primary px-3 py-2 rounded border border-border">
                      {msg}
                    </span>
                    <button
                      onClick={() => removeCommitMessage(index)}
                      className="text-red-500 hover:text-red-400 px-2"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={addCommitMessage}
                className="btn-secondary"
              >
                + Add Message
              </button>
            </div>
          </div>
        </div>

        {/* Schedule Settings */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <Clock className="w-5 h-5" />
            <span>Schedule Settings</span>
          </h2>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Start Time (Local)
                </label>
                <input
                  type="time"
                  value={settings.scheduleTime}
                  onChange={(e) => setSettings({ ...settings, scheduleTime: e.target.value })}
                  className="input-field w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  Timezone
                </label>
                <select
                  value={settings.timezone}
                  onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                  className="input-field w-full"
                >
                  <option value="Africa/Nairobi">Africa/Nairobi (EAT)</option>
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">America/New York (EST)</option>
                  <option value="Europe/London">Europe/London (GMT)</option>
                </select>
              </div>
            </div>

            <div className="bg-blue-900/20 border border-blue-500 p-4 rounded-lg flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5" />
              <div className="text-sm text-blue-300">
                <p className="font-medium mb-1">Note about scheduling:</p>
                <p>
                  The workflow runs between {settings.scheduleTime} and 23:59 in your timezone.
                  Commits are spaced 30-180 seconds apart for natural activity.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end space-x-4">
          {saved && (
            <div className="flex items-center text-green-500">
              <span>Settings saved successfully!</span>
            </div>
          )}
          <button
            onClick={handleSave}
            className="btn-primary flex items-center space-x-2"
          >
            <Save className="w-5 h-5" />
            <span>Save Settings</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings
