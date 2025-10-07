
import './App.css'
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import NxtPage from "./components/NxtPage";

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Navbar user={user} />
      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />
        <Route
          path="/nxt"
          element={user ? <NxtPage user={user} /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}






export default App;

  


