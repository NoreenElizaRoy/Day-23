import {useRef} from "react";

function ChangeBg()
{
    const inputRef=useRef(null);

    const handleStyle =()=>
    {
        inputRef.current.style.border="2px solid blue";
        inputRef.current.style.backgroundColor="lightblue";
        inputRef.current.style.fontSize="20px";
    };

    return(
        <div>
            <input
            type="text"
            placeholder="Enter text"
            ref={inputRef}
            />
            <label>To change style :</label>
            <button onClick={handleStyle}>Click</button>
        </div>
    );
}
export default ChangeBg;