import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MonComposant(props) {
    const composantRef = useRef(null);
    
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

    useEffect(() => {
        const contexte = gsap.context(() => {
            gsap.fromTo(composantRef.current,
                { autoAlpha: 0 },
                {
                    autoAlpha: 1,
                    duration: 1.5,
                    ease: "power2.out",

                    scrollTrigger: {
                        trigger: composantRef.current,
                        start: "top 85%",
                        stagger: 0.5,
                        once: true
                    }
                }
            );
        }, composantRef);

        return () => contexte.revert();
    }, []);


    return (
        <div ref={composantRef} className={`monComposant ${props.monCompo ?? ""} ${props.className ?? ""}`} tabIndex={0} onFocus={monOver} onBlur={monExit} role="group" aria-label={props.titre} >
        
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