import React, {useState} from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const nav = useNavigate();
  const submit = async e=>{
    e.preventDefault();
    try{
      const res = await api.post('/auth/login',{ email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.user.id);
      if(res.data.user.role === 'doctor') nav('/doctor'); else nav('/patient');
    }catch(err){ alert(err.response?.data?.msg || 'Login failed'); }
  };
  return (
    <form onSubmit={submit}>
      <h3>Login</h3>
      <div><label>Email</label><br/><input value={email} onChange={e=>setEmail(e.target.value)} /></div>
      <div><label>Password</label><br/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
      <button type="submit">Login</button>
    </form>
  );
}
