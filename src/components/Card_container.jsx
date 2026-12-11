import React from "react"; 

import Card from "./Card";
import data from "../../data.json"

export default function Card_container (){

    const cardElement = data.map(info => {
        return (
            <Card 
                key={info.id}
                {...info}
            />
        )
    })

    return (
        <div className="card_container">
            {/* <Card /> */}

            {cardElement}
        </div>
    )
}


