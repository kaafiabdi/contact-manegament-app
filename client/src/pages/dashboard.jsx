import React, { useState } from 'react'
import { Navbar } from '../components/navbar'
import { Navigation } from '../components/navigation'
import { Data } from '../components/data'
import { Profile } from '../navcomp/profile'
import { Showcontact } from '../navcomp/showcontact'
import { Addcontact } from '../navcomp/addcontact'
import { Logout } from '../navcomp/logout'

export const Dashboard = ({id,setid}) => {
  const [dooro,setdooro ] = useState("1")


  return (
    <div>
        <Navbar/>

       <div className='flex'>
           <div className='bg-white basis-[25%] h-[530px]'>
            <Navigation
            dooro={dooro}
            setdooro={setdooro}
            />
           </div>

           <div className='bg-black basis-[75%] h-[530px] text-white'>
              <div>
                {dooro === "1" && <Profile/>}
              </div>
              <div>
                {dooro === "2" && <Showcontact id={id} setid={setid} />}
              </div>
              <div>
                {dooro === "3" && <Addcontact />}
              </div>
              <div>
                {dooro === "4" && <Logout/>}
              </div>
            
           </div>
       </div>

        </div>
  )
}
