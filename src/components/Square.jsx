import {useState,useMemo} from "react";

function Square()
{
    const [num,setNum]=useState("");

    const result = useMemo(()=>{
        return num*num;
    },[num]);

    return (
        <div>
            <label>Enter Number :</label>
            <input 
            type="number"
            value={num}
            onChange={(e)=>setNum(e.target.value)}/>

            <h2>{result}</h2>
        </div>
    );

}

export default Square;