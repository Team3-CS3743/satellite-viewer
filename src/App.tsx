
import './App.css'
import GlobeViewer from './globe-viewer/GlobeViewer'
import SimulationProvider from './simulation/SimulationProvider'
import Timeline from './panels/timeline/Timeline'

function App() {
  

  return (
    <>
    <SimulationProvider>
      <GlobeViewer />
      <Timeline />
    </SimulationProvider>
    </>
  )
}

export default App
