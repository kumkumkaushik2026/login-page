import React from 'react'
import "./App.css";
function First() {
  return (
    <>
    <div className="login-box">
      <h2 id="abc">Login form</h2>
      <div id="xyz">
        <div id="left">
          <p>Login</p></div>
          <div id="right">
            <p>Sign-up</p>
          </div>
      </div>
      
      <input type="email" placeholder="Enter email: " id="email" />
      <br/>
     <input type="password"placeholder="Enter password: "  id="password"/>
     <p id="text">
      Forgot Password?
     </p>
  <br/>

  <div id="button">
    <p>Login</p>
  </div>
<div id="last">
 <p> Not a member? <span>Sign-up now</span></p>

</div>

    </div>
</>
  )
}

export default First;