import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IoLogOut } from "react-icons/io5";

export const Navbar = () => {

  const [user,setuser] = useState(null)
  const navigate = useNavigate()
  useEffect(()=>{
      const userData = JSON.parse(localStorage.getItem('user'))
      setuser(userData)
  },[])

  function logout(){
    localStorage.removeItem('user')
    navigate('/login')

  }

  return (
    <div className='bg-blue-700 p-4 flex justify-between px-10 text-white items-center'>
        <p className='uppercase text-2xl '>contact ms</p>

        <div className='capitalize flex gap-3 font-bold'>
            { user? 
            (
              <div className='flex gap-1 '>
                <div>
                   <p className=''>{user.username}</p>
                   <p className='ml-18 mt-[-7px] text-gray-200 absolute'>{user.role}</p>
                </div>
                <div className='bg-gray-100 text-black w-[41px] h-[40px] rounded-[100%] text-center text-[20px] pt-1'>c</div>
                <button onClick={logout}>
                         <IoLogOut/>
                </button>
              </div>
            )
            :
            (<div className='flex gap-3'>
                <p>
                  <Link to="/login">login</Link>
               </p>
               <p >
                  <Link to="/register">register</Link>
                </p>

            </div>)
                
                }
        </div>

    </div>
  )
}

//  <div className='capitalize flex gap-3 font-bold'>
//             <p>about</p>
//             <p>
//                 <Link to="/login">login</Link>
//               </p>
//             <p >
//                 <Link to="/register">register</Link>
//                 </p>
//                 <div>
                 
//                 </div>
//         </div>

