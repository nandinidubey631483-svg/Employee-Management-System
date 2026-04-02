import React from 'react'
import { useState } from 'react';


const Login = ({handleLogin}) => {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e)=>{
    e.preventDefault();
    handleLogin(email,password)
    

    
    setEmail("");
    setPassword("");
  }
  return (
    <div className='flex h-screen w-screen items-center justify-center'
    >
        <div className='border-2 rounded-xl border-emerald-600 p-20'>
            <form  onSubmit={(e)=>{
              submitHandler(e)
            }}
              className='  flex flex-col items-center justify-center'>
                <input value={email}
                 onChange={(e)=>{
                  setEmail(e.target.value);
                }}
                required className='outline-none bg-transparent border-2 border-emerald-600 py-3  px-5 text-xl rounded-full placeholder:text-gray-400' type="email" placeholder='Enter Your email'  autoComplete="current-password" />
                <input value={password}
                 onChange={(e)=>{
                  setPassword(e.target.value);
                }}
                 required className='outline-none bg-transparent border-2 border-emerald-600 py-3  px-5 text-xl rounded-full placeholder:text-gray-400 mt-3' type="password" placeholder='Enter your password' />
                <button className='bg-emerald-600 text-white py-3 px-5 rounded-full mt-2'>Login</button>
            </form>

        </div>
    </div>
  )
}

export default Login