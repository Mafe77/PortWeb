import AuroraField from "./AuroraField.jsx";
import Reveal from "./Reveal.jsx";
import {Link} from 'react-router-dom';

import e0 from '../assets/bunnyproj.gif'
import e1 from '../assets/Engine1.png'
import e2 from '../assets/Engine2.png'



const BG_COLORS = ["#2FA3DC", "#3F66A8", "#8CC8E3", "#2FA3DC", "#C3D3E3"];

const NAV = [
  { name: "HOME", href: "/" },
  { name: "GAME ENGINE", href: "/GameEngine" },
  { name: "ABOUT", href: "/about" },
];

const META = [
  { label: "Year", value: "2026" },
  { label: "Language", value: "C++" },
];

const IMAGES = [
  { 
    src: e0, 
    alt: "0",
    caption: "0" 
  },
];


export default function BunnyPage() {
  return (
    <AuroraField colors={BG_COLORS} background="#5C8DBE" blend="source-over" vignette={false}>
      <div className="relative min-h-screen px-[6%] py-8 text-white">
        {/* Left column: brand, nav, project info */}
        <aside className="md:fixed md:left-[6%] md:top-8 md:bottom-16 md:w-52 flex flex-col">
          <div>
            <h1 className="text-xl font-bold leading-none tracking-wide">MARIA TALHAFERRO</h1>
            <h2 className="text-sm font-semibold">Portfolio 2026</h2>
          </div>

          <nav className="mt-10 flex flex-col gap-1 text-xs font-light">
            {NAV.map((item) => (
              <Link key={item.name} to={item.href} className="hover:opacity-70">
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-10 md:mt-auto">
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-xs">
              {META.map((m) => (
                <div key={m.label} className="contents">
                  <dt className="font-light">{m.label}</dt>
                  <dd className="font-light">{m.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href="https://github.com/Mafe77/GameEngine"
              target="_blank"
              rel="noreferrer"
              className="mt-4 block text-lg hover:opacity-70"
            >
              GitHub
            </a>
          </div>
        </aside>

        {/* Main content */}
        <main className="pt-16 md:pt-20 md:pl-52">
          <div className="mx-auto max-w-3xl">   {/* one shared width, so one shared left edge */}
            <h1 className="text-6xl md:text-7xl font-bold tracking-wide">Farm Adventure</h1>

            <section className="mt-16">
              <h2 className="text-3xl font-semibold">Introduction</h2>
              <p className="mt-4 max-w-md text-base leading-7 text-white/85">
               Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis in veniam minus totam unde.
               Animi rem, quam nisi odio, magni aperiam dolorem modi beatae sint autem culpa ratione ut maiores.
               Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis in veniam minus totam unde.
               Animi rem, quam nisi odio, magni aperiam dolorem modi beatae sint autem culpa ratione ut maiores.
              </p>
            </section>

            <section className="mt-24 flex flex-col gap-16 pb-32">
              {IMAGES.map((img) => (
                <Reveal key={img.src}>
                  <img src={img.src} alt={img.alt} className="w-full rounded-lg shadow-xl" />
                </Reveal>
              ))}
            </section>
          </div>
        </main>
      </div>
    </AuroraField>
  );
}
