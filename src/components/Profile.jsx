import React from 'react'
import { FaInstagramSquare } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";
import { BsFillThreadsFill } from "react-icons/bs";
import { IoIosMail } from "react-icons/io";
import photo from '../Assets/photo.jpg'

export default function Test() {
  return (  
    <div className='  justify-center flex items-center flex-col over py-35 '>
       <div className=' hover:bg-linear-to-r from-red-500 to-orange-500 rounded-4xl flex flex-col items-center p-4'> 
        <div className='h-40 w-40 rounded-full overflow-hidden justify-center items-center  '>
            <img className='h-full w-full object-cover' src={photo} alt="" />
        </div>
       
        <div className='text-white '>
        <h1  className='font-extrabold text-3xl p-5 underline hover:text-amber-200 '> PRATHAM GANGWAR</h1>
        <h2 className='font-bold text-xl p-5 py-0.5'>ReactJS||Javascript||MongoDB||Python </h2>
        
            

        <div className='flex gap-4 px-5 py-5'>
            <a target='_blank' className='hover:text-[#C13584] duration-200' href="https://www.instagram.com/_pr4thxam_/"><FaInstagramSquare /></a>
            <a target='_blank' className='hover:text-blue-500 duration-200' href="https://www.facebook.com/profile.php?id=61585471524530"><FaFacebook /></a>
            <a  target='_blank' href="https://web.telegram.org/k/"><FaTelegramPlane /></a>
            <a target='_blank' className='hover:text-red-500 duration-200' href="https://www.youtube.com/@BEASTCHRONIC"><FaYoutube /></a>
            <a target='_blank' href="https://www.threads.com/@_pr4thxam_"><BsFillThreadsFill /></a>
            <a target='_blank' className='hover:text-amber-900 duration-200' href="mailto:prathambeast247@gmail.com"><IoIosMail /></a>
        </div>
        </div>
       </div> 
    </div>
  )
}
