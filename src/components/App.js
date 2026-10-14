
import React, {useState, useEffect, useRef} from "react";
import './../styles/App.css';

const convertTime = (elapsedTime) => {
  const m = Math.floor(elapsedTime/60000)
  elapsedTime = elapsedTime%60000
  const s = Math.floor(elapsedTime/1000)
  elapsedTime = elapsedTime%1000
  const c = Math.floor(elapsedTime/10)
  
  return { m, s, c }
}

const App = () => {
  const [laps, setLaps] = useState([])
  const intervalRef = useRef(null)
  const et = useRef(0)
  const [time, setTime] = useState({
    minutes: "00", 
    seconds: "00", 
    centiseconds: "00"
  })

  useEffect(() => {
    return () => clearInterval(intervalRef.current)
  }, [])

  function handleStart(){
    if(intervalRef.current) return
    intervalRef.current = setInterval(() => {
      et.current += 10
      const { m, s, c } = convertTime(et.current)
      setTime({
        minutes: m < 10 ? String(m).padStart(2, "0") : m,
        seconds: s < 10 ? String(s).padStart(2, "0") : s,
        centiseconds: c < 10 ? String(c).padStart(2, "0") : c
      })
    }, 10);
  }
  function handleStop(){
    clearInterval(intervalRef.current)
    intervalRef.current = null
  }
  function handleLap(){
    setLaps(prev => (
      [...prev,
       `${time.minutes}:${time.seconds}:${time.centiseconds}`
      ]))
  }
  function handleReset(){
    clearInterval(intervalRef.current)
    intervalRef.current = null
    setTime({minutes: "00", seconds: "00", centiseconds: "00"})
    et.current = 0
    setLaps([])
  }

  return (
    <div>
        <p>{`${time.minutes}:${time.seconds}:${time.centiseconds}`}</p>
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onClick={handleLap}>Lap</button>
        <button onClick={handleReset}>Reset</button>
        <ul>
          {
            laps.length > 0 && (
              laps.map(item => <li key={item}>{item}</li>)
            )
          }
        </ul>
    </div>
  )
}

export default App
