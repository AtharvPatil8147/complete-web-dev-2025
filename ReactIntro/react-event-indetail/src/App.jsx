import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './components/Button';

function App() {
  function handleClick() {
    alert("Button clicked!");
  }

  function handleHover() {
    alert("Paragraph hovered!");
  }

  function handleInput(e) {
    // alert("Input changed to: ",e.target.value);
    console.log("Input changed to:", e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    //custon behavior below
    alert("Form submitted")
  }

  return (
    <>

    <Button/>

    <form action="" onSubmit={handleSubmit}>
      <input type="text" onChange={handleInput}/>
      <button type="submit">Submit</button>
    </form>


    <p onMouseOver={handleHover}>
      I am a para
    </p>
      <button onClick={handleClick}>
        Click Me
      </button>
    </>
  )
}

export default App
