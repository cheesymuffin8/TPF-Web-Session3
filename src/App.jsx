import { useState, useEffect } from 'react'
import Composant from "./Composants/Composant";
import MonMahmoud from "./Composants/Mahmoud";
import ModernCard from "./Composants/Kasey";
import { gsap } from "gsap";


export default function App() {

    return (
    <>
    {/* Menu de raccourcis vers les trois sections */}
    <header>
        <span>Raccourcis :</span>
        <nav>
          <a href="#Raccourcis1">Années 1980 et 1990</a>
          <a href="#Raccourcis2">Années 2000 et 2010</a>
          <a href="#Raccourcis3">Années 2010 à aujourd'hui</a>
        </nav>
    </header>

    <div className="Gros"></div>

    <h1>Bienvenue au musée des musiques et des sons iconiques des jeux vidéos</h1>

    <div className="Gros"></div>

    {/* Section rétro */}
    <div className="sectionRetro">
      <h3 id="Raccourcis1" className="Raccourcis1">Jeux vidéo des années 1980 et 1990</h3>
      <Composant className="monCoin" image="coin.png" titre="Monnaie" image2="FloppyDisk.png" audio="Coin.mp3" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classique d'une piece de monnais du jeu Mario Bros"/>
      <Composant className="monPointExclamation" image="PointExclamation.png" titre="Point d'exclamation" image2="FloppyDisk.png" audio="MetalGearSolidAlertSound.mp3" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classique quand un ennemi te repère dans Metal Gear Solid"/>
      <Composant className="monTetris" image="Tetris.jpg" titre="Tetris" image2="FloppyDisk.png" audio="Tetris.mp3" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Music emblématique du jeu Tetris 1989"/>
      <Composant className="monDoom" image="Doom.jpg" titre="Doom" image2="FloppyDisk.png" audio="Doom.mp3" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Music emblématique du jeu Doom 1993 qui s'appelle; At DOOM's Gate"/>
      <Composant className="monPacMan" image="PacMan.png" titre="Pac-Man" image2="FloppyDisk.png" audio="PacMan.mp3" behindName="imgFloppy" imageCache="imageCache" monCompo="monCompo" description="Son classicque du jeu Pac-Man 1980 quand il mange un point"/>
    </div>

    {/* Section années 2000 et 2010 */}
    <div className='section2000'>
      <h3 id="Raccourcis2" className="Raccourcis2">Jeux vidéo des années 2000 et 2010</h3>
      <MonMahmoud className="MonSA2" image="SA2Cover.png" titre="Escape From The City" image2="SA2Disc.png" audio="EscapeFromTheCity.mp3" description="Musique iconique du premier niveau de Sonic Adventure 2"/>
      <MonMahmoud className="MonGTA" image="GTASACover.png" titre="Theme from San Andreas" image2="GTASADisc.png" audio="ThemeFromSanAndreas.mp3" description="Musique emblématique du jeu Grand Theft Auto San Andreas"/>
      <MonMahmoud className="MonHALO" image="Halocover.png" titre="Halo" image2="HaloDisc.png" audio="Halo.mp3" description="Musique emblématique du menu principal du jeu Halo: Combat Evolved"/>
    </div>   
    
    {/* Section moderne*/}
    <div className='SectionModerne'>
      <img src="img/ModernBackgroundColorFilter.jpg" alt="" className="BackgroundColorFilter"/>
      <h3 id="Raccourcis3">Jeux vidéo des années 2010 à aujourd'hui</h3>
      <ModernCard className="Portal2Card" image="Portal2.jpg" titre="Portal 2" image2="USBDrive.png" audio="Portal 2 OST Volume 3 - Want You Gone.mp3" description="Musique joué a la fin de Portal 2"></ModernCard>
      <ModernCard className="EternalCard" image="DoomEternal.jpg" titre="Doom Eternal" image2="USBDrive.png" audio="The Only Thing They Fear Is You.mp3" description="Musique joué durant des batailles"></ModernCard>
      <ModernCard className="UndertaleCard" image="Undertale.jpg" titre="Undertale" image2="USBDrive.png" audio="Fallen Down (Reprise) - Toby Fox.mp3" description="Musique joué durant l'introduction des ruines dans Undertale"></ModernCard>
    </div>
    
    {/* Lecteur audio partagé par toutes les cartes */}
    <div id="audioPlayerWrapper">
        <div id="audioPlayer">
          <div id="musicCover">
            <img src="" alt="" />
          </div>
          <audio src="" controls></audio>
        </div>
      </div>

    </>
  )
}