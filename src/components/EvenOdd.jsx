import {useState,useMemo} from "react";

function EvenOdd()
{
    const [number,setNumber]=useState("");

    const result = useMemo(()=>{

        if (number ==="") return "";

        return number%2=== 0 ? "Even" : "Odd";

    },[number]);

    return (
        <div>
            <label>Enter Number :</label>
            <input
            type="number"
            value={number}
            onChange={(e)=>setNumber(e.target.value)}/>

            <h2>{result}</h2>
        </div>
    );

}
export default EvenOdd;