import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Patient from './pages/Patient';
import Doctor from './pages/Doctor';

export default function App(){
  return (
    <div className="container">
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
        <h2>DocBook</h2>
        <nav>
          <Link to="/" style={{marginRight:10}}>Home</Link>
          <Link to="/login" style={{marginRight:10}}>Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/patient" element={<Patient/>} />
          <Route path="/doctor" element={<Doctor/>} />
        </Routes>
      </main>
    </div>
  );
}
