import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { playTrack } from "../playAudio";

gsap.registerPlugin(Draggable);

export default function MonMahmoud(props) {
    
const MahmoudRef = useRef(null);

   //animation qui joue quand la souris est sur un element

    function monOver(event) {
        const composant = event.currentTarget.closest(".monMahmoud");

        gsap.to(composant.querySelector(".imageCache"), {
            autoAlpha: 1,
            x:20,
            zIndex:1,
        });

        gsap.to(composant.querySelector(".description"), {
            autoAlpha: 1,
            x:280,
            y:-157,
            zIndex:1
        });

    }

    //animation qui joue quand la souris est hors d'un element

    function monExit(event){
        const composant = event.currentTarget.closest(".monMahmoud");

        gsap.to(composant.querySelector(".imageCache"), {
            autoAlpha: 0,
            x:-175,
            zIndex:0
        });

        gsap.to(composant.querySelector(".description"), {
            autoAlpha: 0,
            x:100
        });
    }

    //Permet de prendre un élément et de le déplacer en enfoncant le boton gauche de la souris

    useEffect(() => {
        const contexte = gsap.context(() => {
            Draggable.create(".imageCache",{ 
                type:"x,y",
                
                onRelease() {
                gsap.to(".imageCache", {
                    x: 0, 
                    y: 0,
                });
                }
                    
                }
            );
        }, MahmoudRef);

        return () => contexte.revert();
    }, []);

    
    
    

  
   

    return (
        <div ref={MahmoudRef} className={`monMahmoud ${props.monMahmoud ?? ""} ${props.className ?? ""}`}>
            <div className="imageGroup"  onMouseEnter={monOver} onMouseLeave={monExit} >  
                <img src={"img/" + props.image} alt={props.titre} onClick={() => playTrack(props.image, props.audio)}/>
                <img className={"imageCache " + props.imageCache} src={"img/" + props.image2} alt={props.behindName}/>
            </div>

            

            <div className={"description "}> 
               <div> <h4>{props.titre}</h4> </div> 
               <p> {props.description} </p>
            </div>

        </div>
    )
}


    
