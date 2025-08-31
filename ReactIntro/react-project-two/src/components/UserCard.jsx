import React from 'react'

import './UserCard.css'

const UserCard = (props) => {
  return (
    <div className='user-container'>
        <p id='user-name'>{props.name}</p>
        <img id='user-img' src={props.pic} alt="altText"/>
        <p id='user-desc'>Decription of {props.name} <br/> {props.desc}</p>
      
    </div>
  )
}

export default UserCard
