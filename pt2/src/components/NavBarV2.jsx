import { Link } from 'react-router-dom';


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
  ];

export default function NavBarV2() {


 return (
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="border-l-6 pl-2">
            <h1 className="text-3xl font-bold leading-none">MARIA TALHAFERRO</h1>
            <h2 className="text-lg font-regular">Portfolio 2026</h2>
          </div>
          <nav className="flex gap-6 md:gap-6 text-md font-light">
            {NAV.map((item) => (
              <div className="border-t-2 w-[15vh]">                
                <Link to={item.href} className="hover:opacity-70 hover:border-t-4">{item.name}</Link>
              </div>
            ))}
          </nav>
        </header>
    );
}
