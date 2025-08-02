import React, { useState } from 'react'
import { Navbar } from '../components/navbar'
import image1 from '../assets/OIF.jpeg'; // faylka magaciisa ha nadiif ahaado
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export const Login = () => {
    
    const [email,setemail] = useState("")
    const [password,setpassword] = useState("")
    
    const navigate = useNavigate()

     async function shaqo(e){
        e.preventDefault()


        try{
           const ress = await axios.post("http://localhost:1000/contactmaneger/user/login",{email,password})
          
            localStorage.setItem('user', JSON.stringify(ress.data.user))
          
           navigate("/dashboard")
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
       <div className='bg-gray-300/70 capitalize w-[350px] rounded-[5px] p-3 m-auto mt-20 mb-2'>
        <p className='text-center text-2xl font-bold'>Login</p>
        <form action="" onSubmit={shaqo}>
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
             <button className='bg-blue-400 w-[100%] p-1 rounded-[5px] mt-2 capitalize font-bold text-white pb-2' type='submit'>login</button>
             <p className='mb-3'>dont have an account? <span className='underline text-black font-bold'>register</span></p>
        </form>
       </div>

    </div>
    </>
  )
}
