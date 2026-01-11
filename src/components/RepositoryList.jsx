import { formatDistanceToNow } from 'date-fns'
import { Star, GitFork, Circle } from 'lucide-react'

function RepositoryList({ repos }) {
  const getLanguageColor = (language) => {
    const colors = {
      JavaScript: 'bg-yellow-500',
      TypeScript: 'bg-blue-500',
      Python: 'bg-blue-400',
      Java: 'bg-orange-500',
      Go: 'bg-cyan-500',
      Ruby: 'bg-red-500',
      PHP: 'bg-purple-500',
      C: 'bg-gray-500',
      'C++': 'bg-pink-500',
      'C#': 'bg-green-500',
      HTML: 'bg-orange-400',
      CSS: 'bg-purple-400',
    }
    return colors[language] || 'bg-gray-500'
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Top Repositories</h2>
      
      <div className="space-y-4">
        {repos.map((repo, index) => (
          <div key={index} className="pb-4 border-b border-border last:border-0">
            <div className="flex items-start justify-between mb-2">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-medium"
              >
                {repo.name}
              </a>
              <span className={`px-2 py-1 rounded text-xs ${
                repo.private ? 'bg-yellow-900/20 text-yellow-500' : 'bg-green-900/20 text-green-500'
              }`}>
                {repo.private ? 'Private' : 'Public'}
              </span>
            </div>
            
            {repo.description && (
              <p className="text-sm text-gray-400 mb-2">
                {repo.description}
              </p>
            )}
            
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              {repo.language && (
                <div className="flex items-center space-x-1">
                  <Circle className={`w-3 h-3 ${getLanguageColor(repo.language)} rounded-full`} />
                  <span>{repo.language}</span>
                </div>
              )}
              
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4" />
                <span>{repo.stargazers_count}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <GitFork className="w-4 h-4" />
                <span>{repo.forks_count}</span>
              </div>
              
              <span>
                Updated {formatDistanceToNow(new Date(repo.updated_at), { addSuffix: true })}
              </span>
            </div>
          </div>
        ))}
        
        {repos.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>No repositories found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default RepositoryList
