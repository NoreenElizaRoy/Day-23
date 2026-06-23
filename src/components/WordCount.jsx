import {useState,useMemo} from "react";

function WordCount(){
    const [text,setText]=useState("");

    const length=useMemo(()=>{
        let count=0;

        if (text.trim()!=""){
            count=text.trim().split("").length;
        }
        return count;
        
    },[text]);

    return (
        <div>
            <label>Enter text :</label>
            <input 
            type="textarea"
            value={text}
            onChange={(e)=>setText(e.target.value)}/>

            <h2>Length is : {length}</h2>
        </div>
    );
}
export default WordCount;