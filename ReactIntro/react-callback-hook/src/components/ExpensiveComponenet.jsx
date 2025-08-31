import { compose } from '@reduxjs/toolkit';
import React, { useCallback, useEffect, useRef, useState } from 'react'

const ExpensiveComponenet = () => {
    const [count,setCount] = useState(0);
    const [text,setText] = useState("");
    const previousFunction = useRef(null);

    const expensiveTask = useCallback(
      () => {
        console.log('running expensive task')
        let result=0
        for(let i=0;i<100000000;i++) {
            result+=i
        }
        return result
    },
      [count],
    )

    useEffect(() => {
      if(previousFunction.current) {
        if(previousFunction.current === expensiveTask) {
            console.log("function not re-created");
        }
        else {
            console.log("funton got re-created");
        }
      }
      else {
        previousFunction.current = expensiveTask
      }
    }, [expensiveTask])
    
    


  return (
    <div>
      <input type="text" value={text}
      placeholder='type something'
      onChange={(e) => setText(e.target.value)}
      />

        <p>Expensive Calculation result: {expensiveTask()} </p>

        <button onClick={() => setCount(count+1)}>Increment Count</button>
        <p>Count: {count}</p>
    </div>
  )
}

export default ExpensiveComponenet
