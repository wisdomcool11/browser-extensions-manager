import React from "react";

export default function SubHeading (){

    return (
        <div className="sub_heading">
            <h2>Extentions List</h2>
            {/* sub heading */}
            <div className = "sub_heading_button_container">
                <button >All</button>
                <button>Active</button>
                <button>Inactive</button>
            </div>
        </div>
    )
}
