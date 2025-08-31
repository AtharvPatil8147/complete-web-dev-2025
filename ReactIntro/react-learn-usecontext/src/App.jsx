import { createContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Child1 from './components/Child1'

// step1: Create context
const UserContext = createContext();

// step2: Wrap all the child inside a provider

//step3: pass value

// step4: consume inside consumer

const ThemeContext = createContext();

function App() {
  const [user,setUser] = useState({name:"Atharv"});

  const [theme,setTheme] = useState('light');


  return (
    <>
      <UserContext.Provider value={user}>
        <ThemeContext.Provider value={{theme,setTheme}}>
          
          <div id='container' style={{backgroundColor: theme==='light' ? 'beige' : 'gray'}}>
            <Child1/>
          </div>
        </ThemeContext.Provider>
      </UserContext.Provider>
      
    </>
  )
}

export default App
export {UserContext}
export {ThemeContext}

