import React, { useContext } from 'react'
// import { UserContext } from '../App'
import { ThemeContext,UserContext } from '../App'

const Child3 = () => {
    const {theme,setTheme} = useContext(ThemeContext);
    const user = useContext(UserContext);

    function toggleTheme() {
        if(theme === 'light')
            setTheme('dark')
        else
            setTheme('light')
    }
  return (
    <div>
      <button onClick={toggleTheme}>Change theme</button>
      <br /> <br />
      Name: {user.name}
    </div>
  )
}

export default Child3
