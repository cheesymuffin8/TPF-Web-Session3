import { useState, useEffect } from 'react'
import Composant from "./Composants/Composant";
import MonMahmoud from "./Composants/Mahmoud";
import { gsap } from "gsap";


export default function App() {

    return (
    <>

    <Composant image="coin.png" titre="Coin" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classique d'une piece de monnais du jeu Mario Bros"/>
    <Composant image="PointExclamation.png" titre="Point d'exclamation" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classique quand un ennemi te repère dans Metal Gear Solid"/>
    <Composant image="Tetris.jpg" titre="Tetris" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Music emblématique du jeu Tetris 1989"/>
    <Composant image="Doom.jpg" titre="Doom" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Music emblématique du jeu Doom 1993 qui s'appelle; At DOOM's Gate"/>
    <Composant image="PacMan.png" titre="Pac-Man" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classicque du jeu Pac-Man 1980 quand il mange un point"/>

    </>
  )
}