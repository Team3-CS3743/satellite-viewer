
import './App.css'
import GlobeViewer from './globe-viewer/GlobeViewer'
import SimulationProvider from './simulation/SimulationProvider'
import Timeline from './panels/timeline/Timeline'
import SelectionProvider from './selection/SelectionProvider'

function App() {
  

  return (
    <>
    <SimulationProvider>
      <SelectionProvider>
        <GlobeViewer />
        <Timeline />
      </SelectionProvider>
    </SimulationProvider>
    </>
  )
}

export default App
