import  { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Navbar";
import Login from "./Login";
import NxtPage from "./NxtPage";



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
