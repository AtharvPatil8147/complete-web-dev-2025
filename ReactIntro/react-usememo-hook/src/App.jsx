import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [input,setInput] = useState(0);

  function handleClick() {
    setCount(count+1)
  }

  function expensiveTask(num) {
    console.log('inside expensiveTask')
    for(let i=0;i<1000000000;i++) {}
    return num*2;
  }

  let doubleValue = useMemo(() => expensiveTask(input), [input]);

  return (
    <>
      <button onClick={handleClick}>Increment</button>
      <br /><br />
      Count: {count}

      <div>
        <input type="number" 
        placeholder='enter number'
        value={input}
        onChange={(e) => setInput(e.target.value)}/>
        <br />
        Double: {doubleValue}
      </div>
    </>
  )
}

export default App
