import React, {useEffect, useState} from 'react';
import api from '../utils/api';

export default function Home(){
  const [doctors, setDoctors] = useState([]);
  useEffect(()=>{ api.get('/doctors').then(r=>setDoctors(r.data.doctors)).catch(()=>{}); },[]);
  return (
    <div>
      <h3>Available Doctors</h3>
      <ul>
        {doctors.map(d=> <li key={d.id || d._id}>{d.name} — {d.specialty}</li>)}
      </ul>
    </div>
  );
}
