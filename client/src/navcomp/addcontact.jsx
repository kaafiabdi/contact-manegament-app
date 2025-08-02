import React, { useState } from 'react'
import image from "../assets/OIF.jpeg"
import { FaAddressCard, FaUserPlus } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { MdAlternateEmail } from "react-icons/md";
import { FaRegAddressCard } from "react-icons/fa";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { IoLogOut } from "react-icons/io5";



export const Addcontact = ({bolean, setbolean}) => {
   const[name,setname] = useState("")
   const[email,setemail] = useState("")
   const[phone,setphonme] = useState("")
   const[address,setaddress] = useState("")
   const naviate = useNavigate()

   async function shaqo(e){
      e.preventDefault()

      try{
         await axios.post("http://localhost:1000/contactmaneger/contact/register",{name,email,phone,address})
    
         naviate('/show')
      }catch(err){
         console.log(err);
      }

   }
  return (
   <div
   style={{backgroundImage:`url(${image})`,
     backgroundSize: "cover",
          backgroundPosition: "center",
       
          color: "black",
          padding: "20px",
}}

   >
     
      <form action="" onSubmit={shaqo}
      className='bg-white/70  w-[50%] m-auto p-4 px-5 capitalize text-black rounded-[4px] mt-20'
      >
        <p className='text-center font-bold text-[20px]'>add contact</p>
       
       <div className='flex items-center gap-2 mt-4 '>
           <FaUserPlus className='mt-2'/>
           <input 
              type="text" 
              placeholder='Enter Contact Name'
              className=' border-b-1 border-black p-1 w-[400px] '
              value={name}
              onChange={(e)=>setname(e.target.value)}
        />
       </div>

        <div className='flex items-center gap-2 mt-3'>
           <IoCall className='mt-2'/>
           <input 
              type="number" 
              placeholder='Enter Contact Phone'
              className=' border-b-1 border-black p-1 w-[400px] '
               value={phone}
              onChange={(e)=>setphonme(e.target.value)}
        />
       </div>

        <div className='flex items-center gap-2 mt-3'>
           <MdAlternateEmail className='mt-2'/>
           <input 
              type="text" 
              placeholder='Enter e-mail'
              className=' border-b-1 border-black p-1 w-[400px] '
               value={email}
              onChange={(e)=>setemail(e.target.value)}
        />
       </div>

        <div className='flex items-center gap-2 mt-3'>
           <FaAddressCard className='mt-2'/>
           <input 
              type="text" 
              placeholder='Enter Address'
              className=' border-b-1 border-black p-1 w-[400px] '
               value={address}
              onChange={(e)=>setaddress(e.target.value)}
        />
       </div>

       <button className='bg-blue-600 mt-3 p-1 w-[100%] rounded-[5px] text-white font-bold' type='submit'>Add</button>
       
      </form>
   </div>
  )
}
