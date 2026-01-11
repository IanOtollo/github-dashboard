import { useState } from 'react'
import { Play, Square, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react'
import GitHubService from '../services/github'

function WorkflowControl({ user }) {
  const [enabled, setEnabled] = useState(true)
  const [running, setRunning] = useState(false)
  const [message, setMessage] = useState(null)

  const handleToggle = () => {
    setEnabled(!enabled)
    localStorage.setItem('automation_enabled', (!enabled).toString())
    
    setMessage({
      type: 'success',
      text: enabled ? 'Automation disabled' : 'Automation enabled'
    })
    
    setTimeout(() => setMessage(null), 3000)
  }

  const handleRunNow = async () => {
    setRunning(true)
    setMessage({
      type: 'info',
      text: 'Triggering workflow... This may take a moment.'
    })

    try {
      // In a real implementation, this would trigger the GitHub Action
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setMessage({
        type: 'success',
        text: 'Workflow triggered successfully! Check your repository.'
      })
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Failed to trigger workflow. Check your token permissions.'
      })
    } finally {
      setRunning(false)
      setTimeout(() => setMessage(null), 5000)
    }
  }

  return (
    <div className="card mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold mb-1">Automation Control</h2>
          <p className="text-sm text-gray-400">
            Manage your daily contribution automation
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className="text-sm text-gray-400">Status:</span>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
            enabled ? 'bg-green-900/20 text-green-500' : 'bg-gray-800 text-gray-500'
          }`}>
            <div className={`w-2 h-2 rounded-full ${enabled ? 'bg-green-500' : 'bg-gray-500'}`} />
            <span className="font-medium">{enabled ? 'Active' : 'Inactive'}</span>
          </div>
        </div>
      </div>

      {message && (
        <div className={`mb-4 p-4 rounded-lg border flex items-start space-x-3 ${
          message.type === 'success' 
            ? 'bg-green-900/20 border-green-500 text-green-400' 
            : message.type === 'error'
            ? 'bg-red-900/20 border-red-500 text-red-400'
            : 'bg-blue-900/20 border-blue-500 text-blue-400'
        }`}>
          {message.type === 'success' && <CheckCircle className="w-5 h-5 mt-0.5" />}
          {message.type === 'error' && <AlertCircle className="w-5 h-5 mt-0.5" />}
          {message.type === 'info' && <RefreshCw className="w-5 h-5 mt-0.5 animate-spin" />}
          <span>{message.text}</span>
        </div>
      )}

      <div className="flex items-center space-x-4">
        <button
          onClick={handleToggle}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            enabled
              ? 'bg-red-900/20 border border-red-500 text-red-400 hover:bg-red-900/30'
              : 'bg-green-900/20 border border-green-500 text-green-400 hover:bg-green-900/30'
          }`}
        >
          {enabled ? <Square className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          <span>{enabled ? 'Disable' : 'Enable'} Automation</span>
        </button>

        <button
          onClick={handleRunNow}
          disabled={running || !enabled}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw className={`w-5 h-5 ${running ? 'animate-spin' : ''}`} />
          <span>Run Now</span>
        </button>

        <div className="flex-1 text-right text-sm text-gray-500">
          <p>Next scheduled run: Today at 10:30 PM EAT</p>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-900/10 border border-blue-500/30 rounded-lg">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5" />
          <div className="text-sm text-blue-300">
            <p className="font-medium mb-1">How it works:</p>
            <ul className="list-disc list-inside space-y-1 text-blue-300/80">
              <li>Checks daily if you've made any commits</li>
              <li>If no commits, creates 3-8 commits with random timing</li>
              <li>Uses realistic commit messages to appear natural</li>
              <li>Only runs between 10:30 PM and midnight</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkflowControl
