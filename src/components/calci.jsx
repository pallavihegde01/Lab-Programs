import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const buttons = [
  '7', '8', '9', '/',
  '4', '5', '6', '*',
  '1', '2', '3', '-',
  '0', 'C', '=', '+',
]

function Calci() {
  const navigate = useNavigate()
  const [hovered, setHovered] = useState(null)

  const handleClick = (value) => {
    const routes = {
      '+': 'plus',
      '-': 'minus',
      '*': 'multiply',
      '/': 'divide',
      '=': 'equal',
      'C': 'clear',
    }
    const routeValue = routes[value] || value
    navigate(`/calci/${routeValue}`)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">

      <div className="grid grid-cols-4 gap-4 w-64">
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => handleClick(btn)}
            onMouseEnter={() => setHovered(btn)}
            onMouseLeave={() => setHovered(null)}
            className="text-white text-xl font-semibold p-4 rounded-md transition"
            style={{
              backgroundColor: hovered === btn ? '#EAD2A8' : '#FFFCE0', // default Tailwind blue-500
              outlineColor: '#FFFCE0',
              color: hovered === btn ? '#000' : '#fff',
            }}
          >
            {btn}
          </button>
        ))}
      </div>

      <button
        onClick={() => navigate('/')}
        className="mt-8 text-sm hover:underline"
        style={{ color: '#FFFCE0' }}
      >
        ← Back to Home
      </button>
    </div>
  )
}

export default Calci
