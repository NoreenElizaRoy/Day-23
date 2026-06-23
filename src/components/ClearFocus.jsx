import {useRef} from "react";

function ClearFocus()
{
    const inputRef=useRef(null);

    const handleClear = () =>
    {
        inputRef.current.value="";
        inputRef.current.focus();
    };

    return(
        <div>
            <labe>Name :</labe>
            <input
            type="text"
            placeholder="Enter name"
            ref={inputRef}/>

            <button onClick={handleClear}>Clear</button>
        </div>
    );
}
export default ClearFocus;