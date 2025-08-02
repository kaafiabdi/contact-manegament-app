import React, { useEffect, useState } from 'react'


import { FaAddressCard, FaUserPlus } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { MdAlternateEmail } from "react-icons/md";
import { FaRegAddressCard } from "react-icons/fa";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { IoLogOut } from "react-icons/io5";

export const Update = ({id,setid}) => {
      const[name,setname] = useState("")
   const[email,setemail] = useState("")
   const[phone,setphonme] = useState("")
   const[address,setaddress] = useState("")
   const navigat = useNavigate()

   const [hoose,sethoose] = useState(id)


   async function shaqo(){
    try{
        await axios.put(`http://localhost:8000/contactmaneger/contact/update/${hoose}`,{email,phone,address,name}),
        navigat("/show")
    }catch(err){
        console.log(err);
        
    }



   }

   function celiye(){
       navigat("/show")
    
   }
  return (
    <div>

             <form action="" onSubmit={shaqo}
              className='bg-gray-300 w-[440px] m-auto p-5 px-5 capitalize text-black rounded-[4px] mt-20'
              >
                <p className='text-center font-bold text-[20px]'>add contact</p>
               
               <div className='flex items-center gap-2 mt-6 '>
                   <FaUserPlus className='mt-2'/>
                   <input 
                      type="text" 
                      placeholder='Enter Contact Name'
                      className=' border-b-1 border-black p-1 w-[400px] '
                      value={name}
                      onChange={(e)=>setname(e.target.value)}
                />
               </div>
        
                <div className='flex items-center gap-2 mt-5'>
                   <IoCall className='mt-2'/>
                   <input 
                      type="number" 
                      placeholder='Enter Contact Phone'
                      className=' border-b-1 border-black p-1 w-[400px] '
                       value={phone}
                      onChange={(e)=>setphonme(e.target.value)}
                />
               </div>
        
                <div className='flex items-center gap-2 mt-5'>
                   <MdAlternateEmail className='mt-2'/>
                   <input 
                      type="text" 
                      placeholder='Enter e-mail'
                      className=' border-b-1 border-black p-1 w-[400px] '
                       value={email}
                      onChange={(e)=>setemail(e.target.value)}
                />
               </div>
        
                <div className='flex items-center gap-2 mt-5'>
                   <FaAddressCard className='mt-2'/>
                   <input 
                      type="text" 
                      placeholder='Enter Address'
                      className=' border-b-1 border-black p-1 w-[400px] '
                       value={address}
                      onChange={(e)=>setaddress(e.target.value)}
                />
               </div>
            
        
               <button className='bg-blue-600 mt-5 mb-2 p-1 w-[100%] rounded-[5px] text-white font-bold' type='submit'>Add</button>
               <button className='underline w-[100%] font-bold' onClick={celiye}>back to dashboard</button>
              </form>
        
        </div>
  )
}
