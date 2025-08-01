import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import './sidepanel.css'

function ChromeApp() {
  const [count, setCount] = useState(0)
  const [carInfo, setCarInfo] = useState({
    make: '',
    model: '',
    year: ''
  })

  const handleCarInfoChange = (field, value) => {
    setCarInfo(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="car-app">
      <header className="app-header">
        <h1>Chrome App!</h1>
        <p>Manage your chrome extension with instant updates</p>
      </header>

      <main className="app-main">
        <section className="counter-section">
          <h3>Quick Counter</h3>
          <button 
            className="counter-btn"
            onClick={() => setCount(count + 1)}
          >
            Count: {count}
          </button>
        </section>

        <section className="car-info-section">
          <h3>Chrome Extension Information</h3>
          <div className="form-group">
            <label htmlFor="make">Name:</label>
            <input
              id="make"
              type="text"
              value={carInfo.make}
              onChange={(e) => handleCarInfoChange('make', e.target.value)}
              placeholder="e.g., Chrome App"
            />
          </div>
          <div className="form-group">
            <label htmlFor="model">Description:</label>
            <input
              id="model"
              type="text"
              value={carInfo.model}
              onChange={(e) => handleCarInfoChange('model', e.target.value)}
              placeholder="e.g., Chrome App"
            />
          </div>
        </section>

        <section className="features-section">
          <h3>Planned Features</h3>
          <ul className="features-list">
            <li>✅ Chrome Extension information form</li>
            <li>⏳ Information form</li>
          </ul>
        </section>
      </main>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ChromeApp />
  </React.StrictMode>
) 