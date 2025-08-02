import React from 'react';
import { Navbar } from '../components/navbar';
import image1 from '../assets/OIF.jpeg'; // faylka magaciisa ha nadiif ahaado

export const Home = () => {
  return (
    <div>
      <Navbar />

      <div
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          color: "black",
          padding: "20px",
         
        }}
      >
        <div className='text-center pt-50'>
           <p className='text-4xl font-bold text-white '>Contact management system</p>
           <p className='text-white'>
                Start collecting your contact in a very smarter way. We provide a very efficient and smarter way to handle contact.
           </p>

        </div>
      </div>
    </div>
  );
};
