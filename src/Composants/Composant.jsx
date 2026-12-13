import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MonComposant(props) {
    
    //animation qui joue quand la souris est sur un element

    function monOver(event) {
        const composant = event.currentTarget.closest(".monComposant");

        gsap.to(composant.querySelector(".imageCache"), {
            opacity: 1,
            x:100
        });

        gsap.to(composant.querySelector(".description"), {
            opacity: 1,
            x:100
        });

    }

    //animation qui joue quand la souris est hors d'un element

    function monExit(event){
        const composant = event.currentTarget.closest(".monComposant");

        gsap.to(composant.querySelector(".imageCache"), {
            opacity: 0,
            x:-100
        });

        gsap.to(composant.querySelector(".description"), {
            opacity: 0,
            x:-100
        });
    }
    

  
    function Scroll() {

        gsap.to(".body",{
            backgroundColor: "#000000",
            scrollTrigger: {
                trigger: ".body",
                start: "top top",
                end: "bottom bottom",
                scrub: true,
                markers: true
            }
        })
    }

     useEffect(() => {
        Scroll();
    }, []); 


    return (
        <div className={`monComposant ${props.monCompo ?? ""} ${props.className ?? ""}`}>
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