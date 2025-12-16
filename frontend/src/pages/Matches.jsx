import React, { useState, useEffect } from 'react'
import { likeAPI } from '../api'
import '../styles/matches.css'

export default function Matches() {
  const [matches, setMatches] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadMatches()
  }, [])

  const loadMatches = async () => {
    try {
      setIsLoading(true)
      const response = await likeAPI.getMatches()
      setMatches(response.data || [])
    } catch (err) {
      setError('Failed to load matches')
    } finally {
      setIsLoading(false)
    }
  }

  const handleStartChat = (userId) => {
    window.location.href = `/chat?user_id=${userId}`
  }

  if (isLoading) {
    return <div className="matches">Loading matches...</div>
  }

  if (matches.length === 0) {
    return (
      <div className="matches">
        <div className="empty-state">
          <h2>No matches yet</h2>
          <p>Keep swiping to find your perfect match!</p>
          <a href="/discover">Discover more</a>
        </div>
      </div>
    )
  }

  return (
    <div className="matches">
      <h1>Your Matches</h1>
      {error && <div className="error-message">{error}</div>}

      <div className="matches-grid">
        {matches.map((match) => (
          <div key={match.user_id} className="match-card">
            <h3>{match.display_name}</h3>
            <button onClick={() => handleStartChat(match.user_id)}>
              Message
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
