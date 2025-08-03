import React, { useState } from "react";
import './App.css';
import Login from './login';
import Register from './Register';
import Profile from './Profile';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { UserContext } from "./UserContext";


function App() {
  const [savedUsers, setSavedUsers] = useState([]);

  return (
    <UserContext.Provider value={{ savedUsers, setSavedUsers }}>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/Profile" element={<Profile />} />
          </Routes>
        </div>
      </Router>
    </UserContext.Provider>
  );
}

export default App;
