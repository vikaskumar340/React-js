import { useState } from "react";

const User = ({name, location}) => {
    const [count] =useState(1);
    const [count2] =useState(2);
    return (
        <div>
            <h2>Name : {name}</h2>
            <h4>Infosys</h4>
            <p>Sr.software Engineer</p>
            <p>{location}</p>
            <div>{count} , {count2}</div>
        </div>
    );   
}

export default User;