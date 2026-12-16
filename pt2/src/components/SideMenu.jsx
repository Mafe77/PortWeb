import React from 'react'
import {Link} from 'react-router-dom';



export default function SideMenu() {
  return (
    <div>
        <div className="border-l-6 pl-2">
            <h1 className="text-3xl font-bold leading-none">MARIA TALHAFERRO</h1>
            <h2 className="text-lg font-regular">Portfolio 2026</h2>
        </div>

        <div className='absolute flex flex-col py-10'>
            <div className='flex flex-col pt-10 font-light'>
                <Link to="/" className='hover:font-bold'>HOME</Link>
                <Link to="/GameEngine" className='hover:font-bold'>GAME ENGINE</Link>
                <Link to="/about" className='hover:font-bold'>ABOUT</Link>
                <div className='grid grid-cols-2 py-50 gap-0.5'>
                    <h2 className='pr-5 text-sm'>Year</h2>
                    <h2 className='font-bold'>2026</h2>
                    <h2 className='pr-5 text-sm'>Language</h2>
                    <h2 className='font-bold'>C++</h2>
                </div>
                <a className='relative underline text-2xl font-bold hover:text-black cursor-pointer'>See Project</a>
            </div>
        </div>
    </div>
  )
}
