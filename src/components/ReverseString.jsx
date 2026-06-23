import {useState,useMemo} from "react";

function ReverseString(){
    const [string,setString]=useState("");

    const reverse = useMemo(()=>{
        return string.split("").reverse().join("")
    },[string]);

    return (
        <div>
            <label>Enter the string :</label>
            <input 
            type="text"
            value={string}
            onChange={(e)=>setString(e.target.value)}/>

            <h3>{reverse}</h3>
        </div>

    );

}
export default ReverseString;