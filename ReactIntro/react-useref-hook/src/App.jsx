import { useState,useEffect, useRef } from 'react'
import './App.css'

function App() {

  const [time,setTime] =useState(0);
  let timerRef = useRef(null);

  function startTimer() {
    timerRef.current = setInterval(() => {
      setTime(time => time+0.01)
    }, 10);
  }

  function stopTimer() {
    clearInterval(timerRef.current);
    timerRef.current=null;
  }

  function resetTimer() {
    stopTimer();
    setTime(0);
  }

  // const [count,setCount] = useState(0);
  // let val = useRef(0);
  // let btnRef = useRef();

  // function handleClick() {
  //   val.current = val.current + 1;
  //   console.log("Value: ",val.current)
  //   setCount(count+1);
  // }

  // useEffect(() => {

  //   console.log("Re-rendered")
  // })

  // function changeColor() {
  //   btnRef.current.style.backgroundColor = 'red'
  // }
  
  return (
    <>
      {/* <button ref={btnRef} onClick={handleClick}>Increment</button>
      <br /><br />
      <button onClick={changeColor}>Change color</button>
      <br /><br />
      Count: {count} */}


      <h1>Stopwatch: {time.toFixed(2)} seconds</h1>
      <button onClick={startTimer}>Start</button>
      <br /><br />

      <button onClick={stopTimer}>Stop</button>
      <br /><br />

      <button onClick={resetTimer}>Reset</button>
      <br /><br />
    </>
  )
}

export default App
