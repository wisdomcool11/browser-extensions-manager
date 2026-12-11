
import React from "react";

// imports
import Header from "./Header";
import SubHeading from "./SubHeading";
import Card_container from "./Card_container";

export default function Dashboard (){

    return (
        <main>
            <Header />
            <div className="card_display">
                <SubHeading />
                <Card_container />
            </div>
        </main>
    )
}
