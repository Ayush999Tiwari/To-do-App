import { useState } from "react";
import React from "react";
import { json } from "zod/v4";
//import { createtodo } from "../../../Backend/types";
const CreateTodo = () => {
    const [title , setitle] = useState("");
    const [description , setdescription] = useState("");
    return (
        <div>
            <input id=" title" type="text" placeholder="title" onChange={function(e){
                const value = e.target.value;
                 setitle(e.target.value);
            }}/> <br/>
            <input id="desc" type="text" placeholder = "title" onChange={function(e){
                const value = e.target.value;
                setdescription(e.target.value);
            }}/> <br/>
            <button onClick={() => {
                fetch('http://localhost:3000/todo', {
                    method : 'POST',
                    body: JSON.stringify({
                        title : title, 
                        description : description
                    }),
                    headers:{
                        'Content-Type' : 'application/json'
                    }
                }).then(async function(response) {
                    const data = await response.json();
                    alert("Todo Created")
                })
            }}>Add Todo</button>
        </div>
    )
}
export default CreateTodo;  