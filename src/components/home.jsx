import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password === 'q1w2e3r4t5y6') {
      navigate('/calci')
    } else {
      alert('Incorrect password')
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 p-4">
      <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-4 w-full max-w-xs">
        <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none"
        style={{ outlineColor: '#FFFCE0' }}
        autoFocus
        />
        <button
        type="submit"
        className="w-full py-2 rounded-md transition"
        style={{ backgroundColor: '#FFFCE0', color: '#4B5563' /*gray-700*/ }}
        >
        Enter
        </button>

      </form>
    </div>
  )
}

export default Home
