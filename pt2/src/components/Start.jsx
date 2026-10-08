import { useState } from 'react';
import { useAppState } from "../AppContext.jsx";
import NavBarV2 from './NavBarV2'
import HomePage from './HomePage'
import GameIcon from '../icons/Game-Icon.png'
import FileIcon from '../icons/File-Icon.png'
import ProfileIcon from '../icons/Profile-Icon.png'
import ProjectsIcon from '../icons/Projects-Icon.png'

import { FaComputer } from "react-icons/fa6";

function Start() {

    const {state ,openApp} = useAppState();

  return (
    <div className='flex flex-col h-screen w-screen border-2 overflow-hidden relative'>
        <div className='absolute top-2 left-4 z-10 text-5xl flex flex-col'>
            
            <div className='hover:bg-gray-300 flex flex-col justify-center items-center'>
                <img className="w-20 h-20" src={ProfileIcon} alt="Profile Icon image" />
                <span className='text-sm relative'>My Profile</span>
            </div>

            <div className='hover:bg-gray-300 text-md flex flex-col justify-center items-center' onClick={() => openApp("gameEngine")}>
                <img className="w-20 h-20" src={GameIcon} alt="Game Icon image" />
                <span className='text-sm relative bottom-3'>Game Engine</span>
            </div>

            <div className='hover:bg-gray-300 flex flex-col justify-center items-center'>
                <img className="w-15 h-15" src={ProjectsIcon} alt="Project Icon image" />
                <span className='text-sm relative'>My Projects</span>
            </div>

            <div className='hover:bg-gray-300 text-md flex flex-col justify-center items-center'>
                <img className="w-15 h-15" src={FileIcon} alt="File Icon image" />
                <span className='text-sm relative'>Resume</span>
            </div>        
            
        </div>

        <div className='relative flex-1 h-screen'>
            <HomePage/>
        </div>
        <NavBarV2/> 
    </div>
  )
}

export default Start