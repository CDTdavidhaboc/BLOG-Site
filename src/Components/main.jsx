import { useState } from "react";
import Save from "./save.jsx"
const Main = () => {

const [name, setname] = useState('');
const [listOfNames, setlistOfNames] = useState([]);

const handleSubmit = (e)=>{
    e.preventDefault();

    setlistOfNames([...listOfNames,name]);
    console.log(listOfNames)
}

return(
        <>
<div className="bg-gray-400 m-10 p-4 ">
            <h1 className="text-center">name inputs</h1>

                <form className="text-center " onSubmit={handleSubmit}>
                            <input 
                            type="text" 
                            name = "name"
                            className="border-2 hover:border-amber-600 p-2 rounded-4xl hover:scale-105 duration-300"
                            onChange={(e) =>setname(e.target.value)}
                            />
    
                        <button className=" border-2 bg-amber-400 p-2 m-2 rounded-4x     " type="submit">Add</button>
                </form>

                <div>
                    <h1 className="text-center">Result:</h1>
                    <h1 className="text-center text-blue-500">{name}</h1>
                </div>

                </div>

                <Save listOfNames = {listOfNames}/>
        </> 
    );
}

export default Main;