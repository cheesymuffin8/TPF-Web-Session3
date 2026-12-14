import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function MonMahmoud(props) {
    
   //animation qui joue quand la souris est sur un element

    function monOver(event) {
        const composant = event.currentTarget.closest(".monMahmoud");

        gsap.to(composant.querySelector(".imageCache"), {
            autoAlpha: 1,
            x:0
        });

        gsap.to(composant.querySelector(".description"), {
            autoAlpha: 1,
            x:280,
            y:-157
        });

    }

    //animation qui joue quand la souris est hors d'un element

    function monExit(event){
        const composant = event.currentTarget.closest(".monMahmoud");

        gsap.to(composant.querySelector(".imageCache"), {
            autoAlpha: 0,
            x:-175
        });

        gsap.to(composant.querySelector(".description"), {
            autoAlpha: 0,
            x:100
        });
    }
    

  
   

    return (
        <div className={`monMahmoud ${props.monMahmoud ?? ""} ${props.className ?? ""}`}>
            <div className="imageGroup">  
                <img src={"img/" + props.image} alt={props.titre} onMouseEnter={monOver} onMouseLeave={monExit}/>
                <img className={"imageCache " + props.imageCache} src={"img/" + props.image2} alt={props.behindName}/>
            </div>

            

            <div className={"description "}> 
               <div> <h4>{props.titre}</h4> </div> 
               <p> {props.description} </p>
            </div>

        </div>
    )
}


    
