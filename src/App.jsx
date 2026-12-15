import { useState, useEffect } from 'react'
import Composant from "./Composants/Composant";
import MonMahmoud from "./Composants/Mahmoud";
import { gsap } from "gsap";


export default function App() {

    return (
    <>
    <header>
        <span>Raccourcis :</span>
        <nav>
          <a href="#Raccourcis1">Années 1980 et 1990</a>
          <a href="#Raccourcis2">Années 2000 et 2010</a>
          <a href="#Raccourcis3">Années 2020 à aujourd'hui</a>
        </nav>
    </header>

    <div className="Gros"></div>

    <h1>Bienvenue au musée des musiques et des sons iconiques des jeux vidéos</h1>

    <div className="Gros"></div>

    <div className="sectionRetro">

      <h3 id="Raccourcis1" className="Raccourcis1">Jeux vidéo des années 1980 et 1990</h3>

      <Composant className="monCoin" image="coin.png" titre="Monnaie" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classique d'une piece de monnais du jeu Mario Bros"/>
      <Composant className="monPointExclamation" image="PointExclamation.png" titre="Point d'exclamation" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classique quand un ennemi te repère dans Metal Gear Solid"/>
      <Composant className="monTetris" image="Tetris.jpg" titre="Tetris" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Music emblématique du jeu Tetris 1989"/>
      <Composant className="monDoom" image="Doom.jpg" titre="Doom" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Music emblématique du jeu Doom 1993 qui s'appelle; At DOOM's Gate"/>
      <Composant className="monPacMan" image="PacMan.png" titre="Pac-Man" image2="FloppyDisk.png" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classicque du jeu Pac-Man 1980 quand il mange un point"/>
    </div>


   <div className='section2000'>

    <img className='WindowsXP' src='img/windowsXP.png'/>
    <h3 id="Raccourcis2" className="Raccourcis2">Jeux vidéo des années 2000 et 2010</h3>
    
    <MonMahmoud className="MonSA2" image="SA2Cover.png" titre="Escape From The City" image2="SA2Disc.png" description="Musique iconique du premier niveau de Sonic Adventure 2"/>
    <MonMahmoud className="MonGTA" image="GTASACover.png" titre="Theme from San Andreas" image2="GTASADisc.png" description="Musique emblématique du jeu Grand Theft Auto San Andreas"/>
    <MonMahmoud className="MonHALO" image="Halocover.png" titre="Halo" image2="HaloDisc.png" description="Musique emblématique du menu principal du jeu Halo: Combat Evolved"/>
   </div>   

    <h3 id="Raccourcis3" className="Raccourcis3">Jeux vidéo des années 2020 à aujourd'hui</h3>
    </>
  )
}