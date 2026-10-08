import { useState, useEffect, Component } from "react";
import { useAppState } from "../AppContext.jsx";

import WindowsLogo from "../icons/Windows-Icon.png"
import GameIcon from "../icons/Game-Icon.png"
import ProfileIcon from "../icons/Profile-Icon.png"
import ProjectsIcon from "../icons/Projects-Icon.png"
import FileIcon from "../icons/File-Icon.png"


function Clock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    const formatted = time.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });

    return <button className='Win-Border m-1 px-2 font-semibold'>{formatted}</button>;
}

function TaskbarButton({ active, onClick, children }) {
    return (
        <button
            onClick={onClick}
            className={`flex flex-row items-center gap-1 h-7 px-3 m-1 rounded-sm font-semibold text-sm
                transition-colors cursor-pointer
                ${active
                    ? 'Win-Border-Rev bg-[#DFE1E4]'
                    : 'Win-Border hover:bg-white/30 active:Win-Border-Rev'
                }`}
        >
            {children}
        </button>
    );
}

export default function NavBarV2() {

  const {state ,openApp} = useAppState();

 return (
        <div className='Win-Border w-full h-9 bg-primary text-black z-10 shadow-md'>
            <div className='flex flex-row items-center justify-between h-full px-1'>
                <div className='flex flex-row items-center h-full'>
                    <TaskbarButton active={state === "start"} onClick={() => openApp("start")}>
                        <img className="h-10 w-10 relative right-2" src={WindowsLogo} alt="windows logo" />
                        <span className="relative right-4">Start</span>
                    </TaskbarButton>

                    <span className='Win-Border h-6 w-px mx-1'></span>

                    <div className="hover:bg-gray-200">
                        <img className="h-8 w-8" src={ProfileIcon} alt="profile icon" />
                    </div>

                    <div className="hover:bg-gray-200">
                        <img className="h-8 w-8" src={ProjectsIcon} alt="profile icon" />
                    </div>

                    <div className="hover:bg-gray-200">
                        <img className="h-8 w-8" src={FileIcon} alt="profile icon" />
                    </div>
                   
                    <span className='Win-Border h-6 w-px mx-1'></span>

                    <TaskbarButton active={state === "gameEngine"} onClick={() => openApp("gameEngine")}>
                        <img src={GameIcon} alt="" className="h-8 w-8 relative right-2"/>
                        <span className="relative right-2">Game Engine</span>
                    </TaskbarButton>

                </div>

                <Clock />
            </div>
        </div>
    );
}
