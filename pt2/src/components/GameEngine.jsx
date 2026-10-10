import { useState, useEffect } from 'react';
import HomePage from './HomePage'
import ContentPanel from './ContentPanel';
import NavBarV2 from './NavBarV2';
import { useAppState } from "../AppContext.jsx";
import ContentPanelv2 from './ContentPanelv2.jsx';



export default function Home() {
    const {state ,openApp} = useAppState();

  return (
    <div className='Win-Border flex flex-col h-screen w-screen overflow-hidden text-white'>
        <div className='Title shrink-0 w-full h-9 flex flex-row items-center justify-between bg-secondary text-white p-2'>

            <span className='px-2 text-small'>Game Engine</span>

            <div className='flex flex-row h-full text-sm text-black'>
                <button className='Win-Border mr-2 w-6 h-fit flex items-center justify-center hover:bg-gray-400 bg-primary' onClick={() => openApp("start")}>—</button>
                <button className='Win-Border mr-2 w-6 h-fit flex items-center justify-center hover:bg-gray-400 bg-primary'>☐</button>
                <button className='Win-Border w-6 h-fit flex items-center justify-center hover:bg-gray-400 bg-primary' onClick={() => openApp("start")}>✕</button>
            </div>
        </div>

        <div className='Nav shrink-0 w-full h-6 flex flex-row text-sm bg-primary text-black'>
            <ul className='flex flex-row m-1'>
                <li className='px-2'>File</li>
                <li className='px-2'>View</li>
                <li className='px-2'>Help</li>
            </ul>
        </div>

        <div className='Win-Border-Rev flex-1 flex flex-row min-h-0 text-black'>
            <div className='Win-Button Left-Bar shrink-0 w-40 h-full bg-primary'>
                <h2 className='Win-Border-B-L w-min px-2 pr-4 text-sm'>Hierarchy</h2>
                <div className='Win-Border-Half inset-0 h-[95%] '>

                </div>
            </div>

            <div className='Win-Border-Rev Scene relative flex-1 h-full'>
                <HomePage/>
            </div>
        </div>

        <div className='Content w-full h-50 bg-primary flex flex-col text-black'>
            <h2 className='Win-Border-B-L w-fit px-2 pr-4 text-sm border-t-2 border-blue-400'>
                Content
            </h2>

            {/* <ContentPanel/> */}
            <ContentPanelv2 />
        </div>

        <NavBarV2/>
      
    </div>
  )
}
