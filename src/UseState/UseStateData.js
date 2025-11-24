import React from 'react'
export const UseStateData = () => {
    var name="Jayesh";
    var changeName=()=>{
        console.log(name);
        name="Trishla";
        console.log(name);
    }
    return (
    <div>
        <h3>{name}</h3>
        <button onClick={changeName}>Change Name</button>
    </div>
    )
}
