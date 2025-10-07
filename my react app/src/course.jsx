import { useState } from "react";

function course({...props}) {
  const[Purchased,setpurchased]=useState("True")
  function Buycourse(discount){
     console.log(props.name,"Purchased with",discount,"%discount")
    setpurchased("false")
    console.log("purchased")
   
   
  }
  
  console.log(props)
    return (
      props.name&&<div className="card">
        <img src={props.image} alt="Course Emoji" />
        <h3>{props.name}</h3>
        <p>{props.price}</p>
        <p>{props.rating}</p>
        <button onClick={()=>Buycourse(20)}>BUY COURSE</button>
        <button onClick={()=>{props.delete(props.id)}}>Delete</button>
        <p>{Purchased}</p>
      </div>
    );
   
    }
  
  
  

 

export default course;
