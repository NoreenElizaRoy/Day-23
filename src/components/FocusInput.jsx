import {useRef} from "react";

function FocusInput (){

    const inputRef =useRef(null);

    const handleFocus = () =>{
        inputRef.current.focus();
    };

    return (
        <div>
            <label>Name :</label>
            <input 
            type="text"
            placeholder="Enter your name"
            ref={inputRef}/>

            <button onClick={handleFocus}>Focus Input</button>


        </div>
    );
}
export default FocusInput;