import React, {useState, useEffect} from 'react';
import api from '../utils/api';

export default function Patient(){
  const [doctorId,setDoctorId]=useState(''); const [date,setDate]=useState(''); const [reason,setReason]=useState('');
  const [doctors,setDoctors]=useState([]);
  useEffect(()=>{ api.get('/doctors').then(r=>setDoctors(r.data.doctors)).catch(()=>{}); },[]);
  const submit = async e=>{
    e.preventDefault();
    try{
      const patientId = localStorage.getItem('userId') || 'demo';
      await api.post('/appointments/book',{ patientId, doctorId, date, reason });
      alert('Booking requested — confirmation emails will be sent.');
    }catch(err){ alert('Failed'); }
  };
  return (
    <div>
      <h3>Book Appointment</h3>
      <form onSubmit={submit}>
        <div><label>Doctor</label><br/>
          <select value={doctorId} onChange={e=>setDoctorId(e.target.value)}>
            <option value="">Select a doctor</option>
            {doctors.map(d=> <option key={d.id || d._id} value={d.id || d._id}>{d.name} — {d.specialty}</option>)}
          </select>
        </div>
        <div><label>Date & time</label><br/><input type="datetime-local" value={date} onChange={e=>setDate(e.target.value)} /></div>
        <div><label>Reason</label><br/><input value={reason} onChange={e=>setReason(e.target.value)} /></div>
        <button type="submit">Book</button>
      </form>
    </div>
  );
}
