import React from 'react'

const ChildComponent = React.memo(
    (props) => {
        console.log("Child component got re-rendered")
    return (
        <div>
        <button onClick={props.onClick}>{props.buttonName}</button>
        </div>
    )
    }
)

export default ChildComponent
