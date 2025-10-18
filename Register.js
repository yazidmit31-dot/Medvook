import React, {useState} from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const nav = useNavigate();
  const submit = async e=>{
    e.preventDefault();
    try{
      await api.post('/auth/register',{ name, email, password });
      alert('Registered. Please login.');
      nav('/login');
    }catch(err){ alert(err.response?.data?.msg || 'Register failed'); }
  };
  return (
    <form onSubmit={submit}>
      <h3>Register</h3>
      <div><label>Name</label><br/><input value={name} onChange={e=>setName(e.target.value)} /></div>
      <div><label>Email</label><br/><input value={email} onChange={e=>setEmail(e.target.value)} /></div>
      <div><label>Password</label><br/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
      <button type="submit">Create account</button>
    </form>
  );
}
