'use client'
import { useState } from "react"

type Props = {
    greetingObj: {
        _id: string;
        greeting: string;
    }
}
const EditGreeting = ({greetingObj}:Props)=>{
    const [greeting, setGreeting] = useState("");
    const changeGreeting = ()=>{
        fetch('/api',{
            method: "PUT",
            body: JSON.stringify({ greeting, id:greetingObj._id })
        })
    }
    return (
        <div key={greetingObj._id.toString()} className="flex gap-3">
            <h1 className="font-bold text-3xl"> {greetingObj.greeting} </h1>
            <input 
                value={greeting}
                onChange={(e)=>setGreeting(e.target.value)}
                placeholder="write new greeting..."
                className="border border-gray-500 rounded-2xl px-3 py-2"
            ></input>
            <button onClick={changeGreeting} className="bg-blue-400 px-3 py-2 rounded-2xl">change this greeting</button>
        </div>
    )
}
export default EditGreeting