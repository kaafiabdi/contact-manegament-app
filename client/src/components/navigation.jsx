import React from 'react'
import { IoLogoFlickr } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { RiContactsBook2Fill } from "react-icons/ri";
import { IoLogOut } from "react-icons/io5";
import { Link } from 'react-router-dom';



export const Navigation = ({dooro,setdooro}) => {
 
  return (
    <div>
         <div className='p-4 ml-7 capitalize font-bold text-[20px] text-center mt-20'>
           <button  className='flex items-center gap-1 py-2 px-2 hover:bg-gray-300  hover:rounded-[5px] '>
              <IoLogoFlickr className='text-3xl '/>
           </button>
           <button
             className='flex items-center gap-1 py-2 px-2 hover:bg-gray-300  hover:rounded-[5px]'
             onClick={()=> {setdooro("1")}}
             >
            <FaUser/> 
            <p>
                profile
            </p>
          </button>
           <button  className='flex items-center gap-1 py-2 px-2 hover:bg-gray-300  hover:rounded-[5px] '
            onClick={()=> {setdooro("2")}}>
            <RiContactsBook2Fill/> 
            <p>show contacts</p>
          </button>
           <button  className='flex items-center gap-1 py-2 px-2 hover:bg-gray-300  hover:rounded-[5px] '
            onClick={()=> {setdooro("3")}}>
            <RiContactsBook2Fill/> 
            <p>add contacts</p>
          </button>
           <button  className='flex items-center gap-1 py-2 px-2 hover:bg-gray-300  hover:rounded-[5px] '
            onClick={()=> {setdooro("4")}}
           >
            <IoLogOut/> 
            <p>logout</p>
          </button>
         </div>
    </div>
  )
}
