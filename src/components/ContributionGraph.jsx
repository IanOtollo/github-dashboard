import { useState, useEffect } from 'react'
import { Calendar } from 'lucide-react'

function ContributionGraph({ username }) {
  const [contributions, setContributions] = useState([])

  useEffect(() => {
    generateMockContributions()
  }, [])

  const generateMockContributions = () => {
    const data = []
    const today = new Date()
    
    // Generate last 365 days
    for (let i = 364; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      
      // Random contribution level (0-4)
      const level = Math.floor(Math.random() * 5)
      
      data.push({
        date: date.toISOString().split('T')[0],
        count: level * 3,
        level: level
      })
    }
    
    setContributions(data)
  }

  const getColor = (level) => {
    const colors = [
      'bg-gray-800',      // 0
      'bg-green-900/50',  // 1
      'bg-green-700/70',  // 2
      'bg-green-600',     // 3
      'bg-green-500'      // 4
    ]
    return colors[level] || colors[0]
  }

  // Group by weeks
  const weeks = []
  let currentWeek = []
  
  contributions.forEach((day, index) => {
    currentWeek.push(day)
    if (currentWeek.length === 7) {
      weeks.push([...currentWeek])
      currentWeek = []
    }
  })
  if (currentWeek.length > 0) {
    weeks.push(currentWeek)
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4 flex items-center space-x-2">
        <Calendar className="w-5 h-5" />
        <span>Contribution Activity</span>
      </h2>
      
      <div className="overflow-x-auto">
        <div className="inline-flex space-x-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col space-y-1">
              {week.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  className={`w-3 h-3 rounded-sm ${getColor(day.level)}`}
                  title={`${day.date}: ${day.count} contributions`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4 text-sm">
        <span className="text-gray-400">
          {contributions.reduce((sum, day) => sum + day.count, 0)} contributions in the last year
        </span>
        <div className="flex items-center space-x-2">
          <span className="text-gray-500 text-xs">Less</span>
          <div className="flex space-x-1">
            {[0, 1, 2, 3, 4].map(level => (
              <div
                key={level}
                className={`w-3 h-3 rounded-sm ${getColor(level)}`}
              />
            ))}
          </div>
          <span className="text-gray-500 text-xs">More</span>
        </div>
      </div>
    </div>
  )
}

export default ContributionGraph
