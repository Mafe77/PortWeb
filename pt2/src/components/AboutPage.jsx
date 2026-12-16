import React from 'react'
import AuroraField from "./AuroraField.jsx";
import NavBarV2 from "./NavBarV2.jsx";
import SideMenu from './SideMenu.jsx';


const BG_COLORS = ["#2FA3DC", "#3F66A8", "#8CC8E3", "#2FA3DC", "#C3D3E3"];

export default function AboutPage() {
  return (
     <AuroraField colors={BG_COLORS} background="#2FA3DC" blend="source-over" vignette={true}>
            <div className="min-h-screen px-[6.7%] py-10">
                <SideMenu/>
            </div>
        </AuroraField>
  )
}

