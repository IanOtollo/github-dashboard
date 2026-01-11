import { Link, useLocation } from 'react-router-dom'
import { Home, Settings, LogOut, Github } from 'lucide-react'

function Navbar({ user, onLogout }) {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-secondary border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Github className="w-8 h-8 text-accent" />
            <span className="text-xl font-bold">GitHub Dashboard</span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                isActive('/') 
                  ? 'bg-accent text-white' 
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/settings"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                isActive('/settings') 
                  ? 'bg-accent text-white' 
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </Link>

            {/* User Info */}
            <div className="flex items-center space-x-3 pl-4 border-l border-border">
              <img
                src={user.avatar_url}
                alt={user.login}
                className="w-8 h-8 rounded-full"
              />
              <span className="text-sm font-medium">{user.login}</span>
              
              <button
                onClick={onLogout}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
