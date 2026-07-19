import React from 'react'
import { useState } from 'react'
import './Login.css'
import Logo from '../../assets/Logo.png'
import {login,signup} from '../../firebase'

function Login() {
  const [SignState,setState] = useState("Sign In");
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[Password,setPassword]=useState("");

  const user_auth = async (event) => {
    event.preventDefault();
    if (SignState === "Sign In") {
      await login(email, Password);
    } else {
      await signup(name, email, Password);
    }
  }


  return (
    <div className='login'>
      <img src={Logo} alt="" className='login-logo'/>
      <div className="login-form">
        <h1>{SignState}</h1>
        <form action="">
          {SignState === "Sign Up" ? 
          <input value={name} onChange={(e)=>{setName(e.target.value)}} type="text" placeholder='Your name' /> : <></>}          
          <input value={email} onChange={(e)=>{setEmail(e.target.value)}} type="email" placeholder='Your Email' />
          <input value={Password} onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder='Password' />
          <button onClick={user_auth} type='submit'>{SignState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form-switch">
          {SignState === "Sign In" ? 
          <p>New to PHANIME? <span onClick={()=>{setState("Sign Up")}}>Sign Up Now</span></p> 
          :  <p >Already have account? <span onClick={()=>{setState("Sign In")}}>Sign In Now</span></p>
          }
        </div>
      </div>
    </div>
  )
}

export default Login
