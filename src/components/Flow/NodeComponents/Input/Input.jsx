import { useState } from "react";

const Input = () => {

    const [data, setData] = useState('')

    const changeHandler = (e) => {
        setData(e.target.value)
        console.log(data);
    }

    return(
        <div>
            <input type="text" onChange={changeHandler} className="border border-amber-900 w-[70px]"/>
        </div>
    )
}
export default Input;