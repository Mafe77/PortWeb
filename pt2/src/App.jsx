import "./App.css";
import { useAppState } from "./AppContext.jsx";
import { useState, useEffect, Component } from "react";
import GameEngine from "./components/GameEngine.jsx";
import { PiWindowsLogo } from "react-icons/pi";
import Start from "./components/Start.jsx";
import NavBarV2 from "./components/NavBarV2.jsx";


function App() {

  const { state } = useAppState();


  const componentMap = {
    gameEngine: <GameEngine/>,
    start: <Start/>
  }

  return (
    <>
      {componentMap[state]}

      {/* <NavBarV2/> */}
    </>
  );
}

export default App;
