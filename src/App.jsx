import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.css';
import './App.css'

function App() {
  const [seconds, setSeconds] = useState(() => JSON.parse(localStorage.getItem('stopwatch') || 'null')?.seconds ?? 0);

  return (

    
    <>
    <h1>stoper</h1>
    <h2> 0 s</h2>
      <div class="btn-group" role="group">
  <button type="button" class="btn btn-success">Start</button>
  <button type="button" class="btn btn-danger" disabled>Stop</button>
  <button type="button" class="btn btn-secondary">Reset</button>
  <button type="button" class="btn btn-info" disabled>Okrążenie</button>
</div>
<button type="button" class="btn btn-outline-danger">Wyczyść pamięć</button>
    </>
  )
}

export default App
