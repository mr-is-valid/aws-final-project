import React, { useState, useEffect } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import ProfileEditor from './pages/ProfileEditor'
import Discover from './pages/Discover'
import Matches from './pages/Matches'
import Chat from './pages/Chat'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('login')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      setIsAuthenticated(true)
      setCurrentPage('discover')
    }
  }, [])

  const handleLoginSuccess = () => {
    setIsAuthenticated(true)
    setCurrentPage('discover')
  }

  const handleRegisterSuccess = () => {
    setIsAuthenticated(true)
    setCurrentPage('profile-editor')
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user_id')
    setIsAuthenticated(false)
    setCurrentPage('login')
  }

  return (
    <div className="app">
      {isAuthenticated && (
        <nav className="navbar">
          <div className="nav-brand">Dating App</div>
          <div className="nav-links">
            <button onClick={() => setCurrentPage('discover')}>Discover</button>
            <button onClick={() => setCurrentPage('matches')}>Matches</button>
            <button onClick={() => setCurrentPage('chat')}>Chat</button>
            <button onClick={() => setCurrentPage('profile-editor')}>Profile</button>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </nav>
      )}

      <main className="main-content">
        {currentPage === 'login' && (
          <Login onLoginSuccess={handleLoginSuccess} onRegisterClick={() => setCurrentPage('register')} />
        )}
        {currentPage === 'register' && (
          <Register onRegisterSuccess={handleRegisterSuccess} onLoginClick={() => setCurrentPage('login')} />
        )}
        {isAuthenticated && currentPage === 'profile-editor' && <ProfileEditor />}
        {isAuthenticated && currentPage === 'discover' && <Discover />}
        {isAuthenticated && currentPage === 'matches' && <Matches />}
        {isAuthenticated && currentPage === 'chat' && <Chat />}
      </main>
    </div>
  )
}

export default App
