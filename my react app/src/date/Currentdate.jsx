import { useEffect, useState } from "react";

import { useEffect, useState } from 'react';

function App() {
   const[Currentdate,setCurrentdate]=useState(new Date());

   useEffect(()=>{
     const timer= setInterval(() => {
     setCurrentdate(new Date());
    },1000);
    return ()=> clearInterval(timer)
   },[])

   const formattimewithzero=(num)=>{
    return num<10?`0${num}`:num;
   }

   const formattime = (hour)=>{
    return hour===0?12:hour>12?hour-12:hour;
   }

   const formatdate=(date)=>{
    const option={weekday:"long",year:"numeric",month:"long",day:"numeric"};
    return date.toLocaleDateString(undefined,option);
   }
   
   return(
    <>
    <div className="digital-clock">
     <h1>Digital-Clock</h1>
    <div className="time">{  formattimewithzero(formattime(Currentdate.getHours()) )}:
      {formattimewithzero(Currentdate.getMinutes())}:
      {formattimewithzero(Currentdate.getSeconds())}
      {Currentdate.getHours()>=12?"PM":"AM"}</div>
    <div className="date">{formatdate(Currentdate)}</div>
    </div>
    </>
    
    
    
   
)
  
  
}