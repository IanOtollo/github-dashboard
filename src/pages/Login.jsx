import { useState } from 'react'
import { Github, Key } from 'lucide-react'
import GitHubService from '../services/github'

function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [token, setToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Set token in service
      GitHubService.setToken(token)
      
      // Fetch user data
      const userData = await GitHubService.getUserData(username)
      
      // Store token and login
      onLogin(userData)
    } catch (err) {
      setError('Invalid username or token. Please check your credentials.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Github className="w-16 h-16 text-accent" />
          </div>
          <h1 className="text-3xl font-bold mb-2">GitHub Dashboard</h1>
          <p className="text-gray-400">Monitor and manage your GitHub activity</p>
        </div>

        {/* Login Form */}
        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                GitHub Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="IanOtollo"
                className="input-field w-full"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Personal Access Token
              </label>
              <input
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="ghp_xxxxxxxxxxxx"
                className="input-field w-full"
                required
              />
              <p className="text-xs text-gray-500 mt-2">
                Need a token?{' '}
                <a
                  href="https://github.com/settings/tokens/new?scopes=repo,workflow,user"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Create one here
                </a>
              </p>
            </div>

            {error && (
              <div className="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              {loading ? (
                <span>Connecting...</span>
              ) : (
                <>
                  <Key className="w-5 h-5" />
                  <span>Connect to GitHub</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Required scopes: repo, workflow, user</p>
          <p className="mt-2">
            Built by{' '}
            <a
              href="https://github.com/IanOtollo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              IOM Techs
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
