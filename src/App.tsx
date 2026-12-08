
import './App.css'
import GlobeViewer from './globe-viewer/GlobeViewer'
import SimulationProvider from './simulation/SimulationProvider'
import Timeline from './panels/timeline/Timeline'
import SelectionProvider from './selection/SelectionProvider'
import StatCard from './panels/statcard/StatCard'

function App() {
  

  return (
    <>
    <SimulationProvider>
      <SelectionProvider>
        <GlobeViewer />
        <Timeline />
        <StatCard />
      </SelectionProvider>
    </SimulationProvider>
    </>
  )
}

export default App
