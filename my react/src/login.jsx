import { useState } from "react";


function Login(){

  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const[error,setError]=useState("");


  const handleLogin = async (e) => {
    e.preventDefault();

    const response = await fetch("public/data/dummydata.json");
    const users = await response.json();

    const foundUser = users.find(
      (e) => e.email === email && u.password === password
    );

    if (foundUser) {
      setError("");
      navigate("/dashboard"); 
    } else {
      setError(" Unauthorized: Invalid username or password");
    }
  };

  
  return(
  <div className="app-container">
      <h1>LOGIN PAGE</h1>
      <div>
        <label htmlFor="MailInput" className="input-lablel"></label>
        <input type="text" id="MailInput" placeholder="Enter Mail ID" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="PassInput" className="input-lablel"></label>
        <input type="text" id="PassInput" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button onClick={handleLogin}>SUBMIT</button>
      </div>
    </div>
    
 );}

export default Login;
//npx json-server --my-react/data/dummydata.json --port 3000 --static ./data
