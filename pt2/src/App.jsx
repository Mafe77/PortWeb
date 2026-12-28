import "./App.css";

import AboutPage from "./components/AboutPage.jsx";
import GameEngine from "./components/GameEngine.jsx";

import Portfolio from "./components/mainPage.jsx";
import SafeDriving from "./components/SafeDriving.jsx";
import AlphaGo from "./components/AlphaGo.jsx";

import {BrowserRouter, Routes, Route} from 'react-router-dom';
import BunnyPage from "./components/BunnyPage.jsx";


function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio/>} />
        <Route path="/GameEngine" element={<GameEngine/>} />
        <Route path="/SafeDriving" element={<SafeDriving/>} />
        <Route path="/AlphaGo" element={<AlphaGo/>} />
        <Route path="/BunnyProj" element={<BunnyPage/>} />
        <Route path="/about" element={<AboutPage/>} />
      </Routes>     
    </BrowserRouter>
  );
}

export default App;
