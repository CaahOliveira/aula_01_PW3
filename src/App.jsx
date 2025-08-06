import './App.css'
import HelloWorld from './components/HelloWorld'
function App() {
  
  const nome = "Cleide"
  const newName = nome.toUpperCase()

  function sum(a, b) {
    
    return a + b
  }

  return (
      <div className="App">
        <h1>Eai seus Putos</h1>
        <p>Minha primeira raiva de 3 módulo</p>
        <HelloWorld/>
      </div>
  )
}

export default App
