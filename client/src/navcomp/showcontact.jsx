import React, { useEffect, useState } from 'react'
import { GrUpdate } from "react-icons/gr";
import { MdDelete } from "react-icons/md";
import { IoLogOut } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


export const Showcontact = ({id,setid}) => {
  const[xog,setxog] = useState([])
  const[kaligii,setkaligii] = useState(true)
  const navigate = useNavigate()




 function back(){
  setkaligii(prev => !prev)
  navigate("/dashboard")
   
 }


useEffect(()=>{
     axios.get("http://localhost:1000/contactmaneger/contact/get")
    
    .then((data)=>{
      setxog(data.data.contactoos)
    })
},[])

function update(idga){
  setid(idga)
  navigate('/update')
}


 
async function Delete(idga){

  try{
    await axios.delete(`http://localhost:1000/contactmaneger/contact/delete/${idga}`)
    navigate("/show")

  }catch(err){
    console.log(err);
    
  }

}
















  return (
    <div className='bg-white h-[530px] text-black border-l-2 p-4'>
       <div>
                    {kaligii? <IoLogOut className='text-2xl rotate-180' onClick={back}/>:""}
                 </div>

           

      <table className='w-full' >
        <thead>
          <tr className='capitalize border-b-2 border-gray-300 '>
            <th className=' text-left py-2'>name</th>
            <th className='text-left py-2'>email</th>
            <th className='text-left py-2'>phone</th>
            <th className='text-left py-2'>address</th>
            <th className='text-left py-2'>action</th>
          </tr>
          {xog.map((e,key)=>{
            return(
              <>
              
              <tr className='border-b-2 border-gray-300 text-left'>
            <td className=''>{e.name}</td>
            <td className=''>{e.email}</td>
            <td className=''>{e.phone}</td>
            <td className=''>{e.address}</td>
          
            <td className='flex gap-1 py-2'>
              <GrUpdate className='text-green-600' onClick={()=>update(e._id) }/>
              <MdDelete className='text-red-600' onClick={()=>Delete(e._id)}/>
            </td>
          </tr>
              </>
            )
          })}
        </thead>
        <tbody>
          
        </tbody>
      </table>
       
      

      

    </div>
  )
}