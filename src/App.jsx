import { useState } from 'react'
import Stopwatch from './Stopwatch';
import './App.css'
import './index.css'

function App() {
  const [count, setCount] = useState(0)
 return(
 <Stopwatch />
 )

}

export default App
