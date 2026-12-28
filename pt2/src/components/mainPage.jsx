import AuroraField from "./AuroraField";
import goCard from '../assets/gocard.png'
import AICard from '../assets/aicard.png'
import gameCard from '../assets/gamecard.png'
import rpgCard from '../assets/rpgcard.png'
import emptyCard from '../assets/emptycard.png'

import {useNavigate} from 'react-router-dom';
import NavBarV2 from "./NavBarV2";

const BG_COLORS = ["#2FA3DC", "#3F66A8", "#8CC8E3", "#2FA3DC", "#C3D3E3"];

  const CARDS = [
      {
          id: 0,
          name: "Game Card",
          img: gameCard,
          href: "/GameEngine"
      },
      {
          id: 1,
          name: "AI Card",
          img: AICard,
          href: "/SafeDriving"
      },
      {
          id: 2,
          name: "Go Card",
          img: goCard,
          href: "/AlphaGo"
      },
      {
          id: 3,
          name: "Bunny Card",
          img: rpgCard,
          href: "/BunnyProj"
      },
      {
          id: 4,
          name: "Empty Card",
          img: emptyCard,
          href: "/"
      },
      {
          id: 5,
          name: "Empty Card",
          img: emptyCard,
          href: "/about"
      },
      
  ];
  const NAV = [
    {
      name:"HOME",
      href: "/"
    }, 
    {
      name:"GAME ENGINE",
      href: "/GameEngine"
    }, 
    {
      name:"ABOUT",
      href: "/about"
    }, 
    {
      name:"CONTACT",
      href: "/contact"
    }
  ];


export default function Portfolio() {
  const navigate = useNavigate();

  return (
    <AuroraField colors={BG_COLORS} background="#5C8DBE" blend="source-over" vignette={false}>
      <div className="min-h-screen px-[6.7%] py-10">
       <NavBarV2/>

        <main className="grid grid-cols-2 md:grid-cols-3 pt-4 gap-x-20 gap-y-8 justify-items-center">
          {CARDS.map((card) => (
            <img
              key={card.id}
              src={card.img}
              alt={card.name}
              onClick={() => navigate(card.href ?? "/")}
              className="w-full max-w-[34vh] h-auto [image-rendering:pixelated] transition-transform hover:-translate-y-2"
            />
          ))}
        </main>
      </div>
    </AuroraField>
  );
}