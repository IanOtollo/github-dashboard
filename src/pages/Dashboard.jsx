import { useState, useEffect } from 'react'
import { Activity, GitBranch, Users, Star, TrendingUp } from 'lucide-react'
import GitHubService from '../services/github'
import ContributionGraph from '../components/ContributionGraph'
import RecentActivity from '../components/RecentActivity'
import StatsCard from '../components/StatsCard'
import RepositoryList from '../components/RepositoryList'
import WorkflowControl from '../components/WorkflowControl'

function Dashboard({ user }) {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [user])

  const loadDashboardData = async () => {
    try {
      const data = await GitHubService.getUserStats(user.login)
      setStats(data)
    } catch (error) {
      console.error('Error loading dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-xl">Loading dashboard...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user.name || user.login}! 👋
        </h1>
        <p className="text-gray-400">
          Here's your GitHub activity overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Repositories"
          value={stats?.totalRepos || 0}
          icon={<GitBranch />}
          color="blue"
        />
        <StatsCard
          title="Followers"
          value={stats?.followers || 0}
          icon={<Users />}
          color="green"
        />
        <StatsCard
          title="Following"
          value={stats?.following || 0}
          icon={<Users />}
          color="purple"
        />
        <StatsCard
          title="Recent Activity"
          value={stats?.events?.length || 0}
          icon={<Activity />}
          color="orange"
        />
      </div>

      {/* Workflow Control */}
      <WorkflowControl user={user} />

      {/* Contribution Graph */}
      <div className="mb-8">
        <ContributionGraph username={user.login} />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <RecentActivity events={stats?.events || []} />

        {/* Top Repositories */}
        <RepositoryList repos={stats?.repos || []} />
      </div>
    </div>
  )
}

export default Dashboard
