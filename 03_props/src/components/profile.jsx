import React from 'react'

const Profile = (props) => {
    console.log(props);
  return (
    <div className="profile">
      <img src={props.img} alt="butterfly" ></img>
      <h1>{props.user}</h1>
      <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      <button>View profile</button>
    </div>
  )
}

export default Profile;