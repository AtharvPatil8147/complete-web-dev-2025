import { useCallback, useState } from 'react'
import './App.css'
import ChildComponent from './components/ChildComponent';
import ExpensiveComponenet from './components/ExpensiveComponenet';

function App() {
  // const [count,setCount] = useState(0);

  // function handleClick() {
  //   setCount(count+1);
  // }

  // const handleClick = useCallback(
  //   () => {
  //     setCount(count+1);
  //   },
  //   [],
  // )
  

  return (
    <>
      {/* <div>
        Count: {count}
        <br /><br />
        <button onClick={handleClick}>Increment</button>
        <br /><br /><br />
        <ChildComponent onClick={handleClick} buttonName="Click Me"/>
      </div> */}

      <ExpensiveComponenet/>
    </>
  )
}

export default App
