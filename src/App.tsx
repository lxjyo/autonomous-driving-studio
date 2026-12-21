import './App.css'
import Toolbar from './components/Toolbar'
import Properties from './components/Properties'
import Viewport from './components/Viewport'

function App() {
  return (
    <div className="app flex flex-col">
      <header className="header">
        <h1>Autonomous Driving Annotation Studio</h1>
        <p>3D Data Annotation Platform</p>
      </header>

      <main className="main flex flex-1">
        <Toolbar title="My Toolbar" className="w-[200px] border-r-gray-300 border-r" />
        <Viewport className="flex-1" />
        <Properties className="w-[300px]" />
      </main>
    </div>
  )
}

export default App
