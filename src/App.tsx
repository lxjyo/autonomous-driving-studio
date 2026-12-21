import './App.css'
import Toolbar from './components/Toolbar'
import { useState } from 'react'
import type { IName } from './components/ToolButton'
import Properties from './components/Properties'
import Viewport from './components/Viewport'

function App() {
  const [activeTool, setActiveTool] = useState<IName>("select");
  return (
    <div className="app flex flex-col">
      <header className="header">
        <h1>Autonomous Driving Annotation Studio</h1>
        <p>3D Data Annotation Platform</p>
      </header>

      <main className="main flex flex-1">
        <Toolbar title="My Toolbar" className="w-[200px] border-r-gray-300 border-r" activeTool={activeTool} onUpdateTool={setActiveTool} />
        <Viewport className="flex-1" activeTool={activeTool} />
        <Properties className="w-[300px]" activeTool={activeTool} />
      </main>
    </div>
  )
}

export default App
