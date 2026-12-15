import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import { playTrack } from "../playAudio";

gsap.registerPlugin(ScrollTrigger);

export default function ModernMusicCard(props) {
    const cardRef = useRef(null);
    
    // Affiche la clé USB et la boîte d'infos
    function showDetails(event) {
        const modernCard = event.currentTarget.closest(".ModernMusicCard");

        // La clé USB sort sur le côté
        gsap.to(modernCard.querySelector(".modernCard_usb"), {
            opacity: 1,
            x: 25,
            duration: 0.5,
            overwrite: true,
        });

        // La boîte d'infos descend en fondu
        gsap.fromTo(modernCard.querySelector(".modernCard_info"), {
            autoAlpha: 0,
            y: -50
            
        }, 
        {
            autoAlpha: 1,
            y: 0,
            duration: 0.5
        });

    }
    
    // Cache la clé USB et la boîte d'infos, avec un petit délai
    function hideDetails(event){
        const modernCard = event.currentTarget.closest(".ModernMusicCard");

        gsap.to(modernCard.querySelector(".modernCard_usb"), {
            opacity: 0,
            x: -100,
            duration: 0.5,
            delay: 0.5,
            overwrite: true,
        });

        gsap.to(modernCard.querySelector(".modernCard_info"), {
            autoAlpha: 0,
            y: -50,
            duration: 0.5,
            delay: 0.5,
            overwrite: true,
        });
    }

    // Animation d'apparition de la carte quand on scroll jusqu'à elle
    useEffect(() => {
        const contexte = gsap.context(() => {
            gsap.fromTo(cardRef.current,
                { autoAlpha: 0, translateY: -25, scale: 0.9},
                {
                    autoAlpha: 1,
                    duration: 1.5,
                    ease: "expo.out",

                    translateY: 0,
                    scale: 1,

                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: "top 85%",
                        stagger: 0.5,
                        once: true
                    }
                }
            );
        }, cardRef);

        // Nettoie les animations quand le composant est retiré
        return () => contexte.revert();
    }, []);

    return (
        <div ref={cardRef} className={`ModernMusicCard ${props.className ?? ""}`} tabIndex={0} onFocus={showDetails} onBlur={hideDetails} role="group" aria-label={props.titre} >
            <div className="modernCard_images">
                <img className={"modernCard_usb " + props.modernCard_usb} src={"img/" + props.image2} alt={props.behindName} />
                <img src={"img/" + props.image} alt={props.titre} onMouseEnter={showDetails} onMouseLeave={hideDetails} onClick={() => playTrack(props.image, props.audio)}/>
            </div>

            <div className={"modernCard_info "}> 
                <div>
                    <h4 className="modernCard_title"> {props.titre} </h4> 
                </div> 
                <p className="modernCard_desc"> {props.description} </p>
            </div>

        </div>
    )
}