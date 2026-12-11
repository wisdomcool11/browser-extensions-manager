import React from "react"

export default function Header (){

    return (
        <header>
            {/* logo */}
            <Logo />

            {/* light */}
            <SettingIcon />
        </header>
    )
}

function Logo (){
    return (
        <div className="logo_container">
            <img src="./images/logo.svg" alt="page image icon" />
        </div>
    )
}

function SettingIcon (){
    return (
        <div className="sun-log__container">
            <img src= "./images/icon-sun.svg" alt="sun image icon " />
        </div>
    )
}

