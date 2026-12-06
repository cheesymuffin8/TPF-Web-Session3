import { useState, useEffect } from 'react'
import Composant from "./Composants/Composant";
import MonMahmoud from "./Composants/Mahmoud";
import { gsap } from "gsap";


export default function App() {

    return (
    <>

    <Composant image="coin.png" titre="Coin" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classique d'une piece de monnais du jeu Mario Bros"/>
    
    </>
  )
}