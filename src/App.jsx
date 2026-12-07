import { useState, useEffect } from 'react'
import Composant from "./Composants/Composant";
import MonMahmoud from "./Composants/Mahmoud";
import { gsap } from "gsap";



export default function App() {

    return (
    <>
    <header>
        <span>Raccourcis pour naviguer sur le site:</span>
        <nav>
          <a href="#Raccourcis1">Années 1980 et 1990</a>
          <a href="#Raccourcis2">Années 2000 et 2010</a>
          <a href="#Raccourcis3">Années 2020 à aujourd'hui</a>
        </nav>
    </header>

    <h1>Bienvenue au musée des musiques et des sons iconiques des jeux vidéos</h1>

    
    <div className="sectionRetro">

      <img className="arrierePlan" src="img/ArrierePlan.jpg" alt="arrierePlan"/>
      <h3 id="Raccourcis1" className="Raccourcis1">Jeux vidéo des années 1980 et 1990</h3>

      <Composant className="monCoin" image="coin.png" titre="Coin" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classique d'une piece de monnais du jeu Mario Bros"/>
      <Composant className="monPointExclamation" image="PointExclamation.png" titre="Point d'exclamation" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classique quand un ennemi te repère dans Metal Gear Solid"/>
      <Composant className="monTetris" image="Tetris.jpg" titre="Tetris" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Music emblématique du jeu Tetris 1989"/>
      <Composant className="monDoom" image="Doom.jpg" titre="Doom" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Music emblématique du jeu Doom 1993 qui s'appelle; At DOOM's Gate"/>
      <Composant className="monPacMan" image="PacMan.png" titre="Pac-Man" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classicque du jeu Pac-Man 1980 quand il mange un point"/>
    </div>



    <h3 id="Raccourcis2" className="Raccourcis2">Jeux vidéo des années 2000 et 2010</h3>
    <h3 id="Raccourcis3" className="Raccourcis3">Jeux vidéo des années 2020 à aujourd'hui</h3>
    </>
  )
}