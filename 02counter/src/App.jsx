import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15);

  const addValue = () => {
    if(counter < 20)
      setCounter(counter+1);
  }

  const decreaseValue = () => {
    if(counter > 0) {
      setCounter(counter-1);
    } 
  }

  return (
    <>
      <h1>Adrak chai with himanshu</h1>
      <h2>Counter Value: {counter}</h2>
      <button
      onClick={addValue}
      >Add value {counter}</button>
      <br/> 
      <button
      onClick={decreaseValue}
      >decrease value {counter}</button>
      <p>footer: {counter}</p>
    </>
  )
}

export default App
