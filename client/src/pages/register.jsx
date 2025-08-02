import React, { useState } from 'react'
import { Navbar } from '../components/navbar'
import image1 from '../assets/OIF.jpeg'; // faylka magaciisa ha nadiif ahaado
import axios from 'axios';
import {  useNavigate } from 'react-router-dom';


export const Register = () => {
    const [username,setusername] = useState("")
    const [email,setemail] = useState("")
    const [password,setpassword] = useState("")
    const [role,setrole] = useState("")
    const [error,seterror] = useState("")

    const navigate = useNavigate()

    async function shaqo(e){
        e.preventDefault()


        try{
           const ress = await axios.post("http://localhost:1000/contactmaneger/user/register",{username,email,password,role})
          console.log({ username, email, password, role });

           
           
           navigate("/login")
         
        }catch(err){
            console.log(err);
            
        }

    }

    

  return (
    <>
     <Navbar/>
    <div
    style={{
          backgroundImage: `url(${image1})`, 
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          color: "black",
          padding: "20px",
          backgroundColor: "lightgray",
          backgroundBlendMode:"multiply"
    }}
    >
       <div className='bg-gray-300/70 capitalize w-[350px] rounded-[5px] p-3 m-auto mt-10'>
        <p className='text-center text-2xl font-bold mb-2'>create account</p>
        <form action="" onSubmit={shaqo}>
            <label htmlFor="" className='mt-2'>your name</label><br />
            <input 
            type="text"
            placeholder='enter your name'
            className='bg-white opacity-100 w-[100%] p-1 mt-2 mb-2 rounded-[4px]'
            value={username}
            onChange={(e)=>setusername(e.target.value)}
             />
            <br />

             <label htmlFor="" className='mt-2'>email</label><br />
            <input 
            type="email"
            placeholder='enter your email'
            className='bg-white opacity-100 w-[100%] p-1 mt-2 mb-2 rounded-[4px]'
            value={email}
            onChange={(e)=>setemail(e.target.value)}
             />
            <br />

            <label htmlFor="" className='mt-2'>password</label>
            <br />
            <input 
            type="password"
            placeholder='enter your password'
             className='bg-white opacity-100 w-[100%] p-1 mt-2 mb-2 rounded-[4px]'
            value={password}
            onChange={(e)=>setpassword(e.target.value)}

             />

            <input 
            type="text"
            placeholder='enter role'
            className='bg-white opacity-100 w-[100%] p-1 mt-2 mb-2 rounded-[4px]'
            value={role}
            onChange={(e)=>setrole(e.target.value)}
             />
            <br />
            <p className='px-2 text-red-500'>{error}</p>
             <button className='bg-blue-400 w-[100%] p-1 rounded-[5px] mt-2 capitalize font-bold text-white pb-2' type='submit'>register</button>
             <p className='mb-3'>already have an account? <span className='underline text-black font-bold'>login</span></p>
        </form>
       </div>

    </div>
    </>
  )
}
