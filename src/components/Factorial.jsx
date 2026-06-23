import {useState,useMemo} from "react";

function Factorial()
{
    const [num,setNum]=useState("");

    const fact = useMemo (()=>{
        let result =1;

        for (let i=1;i<=num;i++){
            result*=i;
        }

        return result;
    },[num]);

    return (
        <div>
            <label>Enter number :</label>
            <input
            type="number"
            value={num}
            onChange={(e)=>{setNum(e.target.value)
            }}/>

            <h2>Factorial is : {fact}</h2>
        </div>
    );
}
export default Factorial;