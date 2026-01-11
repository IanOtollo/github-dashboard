import axios from 'axios'

const GITHUB_API = 'https://api.github.com'

class GitHubService {
  constructor() {
    this.token = localStorage.getItem('github_token')
  }

  setToken(token) {
    this.token = token
    localStorage.setItem('github_token', token)
  }

  getHeaders() {
    return {
      Authorization: `token ${this.token}`,
      Accept: 'application/vnd.github.v3+json'
    }
  }

  async getUserData(username) {
    try {
      const response = await axios.get(`${GITHUB_API}/users/${username}`, {
        headers: this.getHeaders()
      })
      return response.data
    } catch (error) {
      console.error('Error fetching user data:', error)
      throw error
    }
  }

  async getContributions(username, from, to) {
    try {
      // Get all user events
      const response = await axios.get(
        `${GITHUB_API}/users/${username}/events`,
        { headers: this.getHeaders() }
      )
      return response.data
    } catch (error) {
      console.error('Error fetching contributions:', error)
      throw error
    }
  }

  async getRepositories(username) {
    try {
      const response = await axios.get(
        `${GITHUB_API}/users/${username}/repos?sort=updated&per_page=10`,
        { headers: this.getHeaders() }
      )
      return response.data
    } catch (error) {
      console.error('Error fetching repositories:', error)
      throw error
    }
  }

  async getCommitActivity(username, repo, since) {
    try {
      const response = await axios.get(
        `${GITHUB_API}/repos/${username}/${repo}/commits?since=${since}`,
        { headers: this.getHeaders() }
      )
      return response.data
    } catch (error) {
      console.error('Error fetching commit activity:', error)
      return []
    }
  }

  async getUserStats(username) {
    try {
      const [userData, repos, events] = await Promise.all([
        this.getUserData(username),
        this.getRepositories(username),
        this.getContributions(username)
      ])

      return {
        user: userData,
        repos: repos,
        events: events,
        totalRepos: userData.public_repos,
        followers: userData.followers,
        following: userData.following
      }
    } catch (error) {
      console.error('Error fetching user stats:', error)
      throw error
    }
  }

  async checkWorkflowStatus(username, repo) {
    try {
      const response = await axios.get(
        `${GITHUB_API}/repos/${username}/${repo}/actions/workflows`,
        { headers: this.getHeaders() }
      )
      return response.data
    } catch (error) {
      console.error('Error checking workflow:', error)
      return null
    }
  }

  async triggerWorkflow(username, repo, workflowId) {
    try {
      const response = await axios.post(
        `${GITHUB_API}/repos/${username}/${repo}/actions/workflows/${workflowId}/dispatches`,
        { ref: 'main' },
        { headers: this.getHeaders() }
      )
      return response.data
    } catch (error) {
      console.error('Error triggering workflow:', error)
      throw error
    }
  }
}

export default new GitHubService()
