import { useState } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import WorkerApp from './components/WorkerApp'

function App() {
  const [activeLayer, setActiveLayer] = useState('layer1')

  return (
    <div className="app-container">
      <header className="app-header glass-panel">
        <div className="header-content container flex items-center justify-between">
          <div className="logo">
            <h1>The Skills <span>Mirage</span></h1>
            <p className="subtitle">India's first open workforce intelligence system</p>
          </div>
          
          <nav className="layer-toggle flex gap-4">
            <button 
              className={`toggle-btn ${activeLayer === 'layer1' ? 'active' : ''}`}
              onClick={() => setActiveLayer('layer1')}
            >
              Layer 1: Market Dashboard
            </button>
            <button 
              className={`toggle-btn ${activeLayer === 'layer2' ? 'active' : ''}`}
              onClick={() => setActiveLayer('layer2')}
            >
              Layer 2: Worker Intel Engine
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content container animate-fade-in">
        {activeLayer === 'layer1' ? <Dashboard /> : <WorkerApp />}
      </main>
    </div>
  )
}

export default App
