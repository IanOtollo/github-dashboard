import { formatDistanceToNow } from 'date-fns'
import { GitCommit, GitPullRequest, Star, GitBranch } from 'lucide-react'

function RecentActivity({ events }) {
  const getIcon = (type) => {
    switch (type) {
      case 'PushEvent':
        return <GitCommit className="w-5 h-5 text-blue-500" />
      case 'PullRequestEvent':
        return <GitPullRequest className="w-5 h-5 text-purple-500" />
      case 'WatchEvent':
        return <Star className="w-5 h-5 text-yellow-500" />
      case 'CreateEvent':
        return <GitBranch className="w-5 h-5 text-green-500" />
      default:
        return <GitCommit className="w-5 h-5 text-gray-500" />
    }
  }

  const getDescription = (event) => {
    switch (event.type) {
      case 'PushEvent':
        const commitCount = event.payload?.commits?.length || 0
        return `Pushed ${commitCount} commit${commitCount !== 1 ? 's' : ''} to ${event.repo.name}`
      case 'PullRequestEvent':
        return `${event.payload.action} pull request in ${event.repo.name}`
      case 'WatchEvent':
        return `Starred ${event.repo.name}`
      case 'CreateEvent':
        return `Created ${event.payload.ref_type} in ${event.repo.name}`
      case 'ForkEvent':
        return `Forked ${event.repo.name}`
      default:
        return `${event.type.replace('Event', '')} in ${event.repo.name}`
    }
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
      
      <div className="space-y-4">
        {events.slice(0, 10).map((event, index) => (
          <div key={index} className="flex items-start space-x-3 pb-4 border-b border-border last:border-0">
            <div className="mt-1">
              {getIcon(event.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-300">
                {getDescription(event)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {formatDistanceToNow(new Date(event.created_at), { addSuffix: true })}
              </p>
            </div>
          </div>
        ))}
        
        {events.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>No recent activity</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default RecentActivity
