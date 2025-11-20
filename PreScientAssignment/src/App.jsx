import Calculator from './components/Calculator'
import NameForm from './components/NameForm'
import ImageScaler from './components/ImageScaler'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <h1>Assignment Components</h1>
      <div className="components-wrapper">
        <div className="component-section">
          <Calculator />
        </div>
        <div className="component-section">
          <NameForm />
        </div>
        <div className="component-section">
          <ImageScaler />
        </div>
      </div>
    </div>
  )
}

export default App
