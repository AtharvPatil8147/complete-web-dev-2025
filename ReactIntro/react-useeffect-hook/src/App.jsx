import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [total,setTotal] = useState(0);

  // variation 1: 
  // runs on every render
  // useEffect(() => {
  //   alert("Run on first render only");
  // })

  // variation 2: 
  // runs on first render 
  // useEffect(() => {
  //   alert("Runs only on fisrt render");
  // }, [])

  // variation 3: 
  // runs on single dependency
  // useEffect(() => {
  //   alert("Runs on updation of count")
  // }, [count])

  // variation 4:
  // runs on more than one dependency
  // useEffect(() => {
  //   alert("Runs on updation of count/total")
  // }, [count,total])
  

  // variation 5:
  // using cleanup too
  // useEffect(() => {
  //   alert("Count is updated")
  
  //   return () => {
  //     alert("Count is unmounted form UI")
  //   }
  // }, [count])
  
  
  

  function handleClick() {
    setCount(count+1);
  }

  function handleClickTotal() {
    setTotal(total+1);
  }
  

  return (
    <>
      <button onClick={handleClick}>Click Me</button>
      <br />
      Count: {count}
      <br />
      <br />
      <button onClick={handleClickTotal}>Click Me</button>
      <br />
      Total: {total}
    </>
  )
}

export default App
