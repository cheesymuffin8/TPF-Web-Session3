import { useEffect, useRef, useState } from "react";

export default function MonComposant(props) {
    
    function monOver() {
        alert("aaa");
    }

    return (
        <div className={"monComposant " + props.monCompo}>
            <div>  
                <img src={"img/" + props.image} alt={props.titre} onMouseEnter={monOver}/>
                <img className={"imageCache " + props.imageCache} src={"img/" + props.image2} alt={props.behindName}/>
            </div>

            <div> 
               <div> <h4>{props.titre}</h4> </div> 
               <p> {props.description} </p>
            </div>

        </div>
    )
}