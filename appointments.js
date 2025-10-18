const express = require('express');
const router = express.Router();
const { Appointment, Doctor, User } = require('../models/index');
const nodemailer = require('nodemailer');

// Configure transport using Gmail SMTP (App Password recommended)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Book appointment - creates appointment and sends emails to doctor & patient
router.post('/book', async (req,res)=>{
  try{
    const { patientId, doctorId, date, reason } = req.body;
    if(!patientId || !doctorId || !date) return res.status(400).json({ msg: 'Missing fields' });
    const appt = await Appointment.create({ patientId, doctorId, date, reason });

    // Fetch patient & doctor info
    const patient = await User.findByPk(patientId);
    const doctor = await Doctor.findByPk(doctorId);

    // Prepare email content
    const subject = `New appointment: ${patient?.name || 'Patient'} on ${new Date(date).toLocaleString()}`;
    const patientHtml = `<p>Hi ${patient?.name || 'Patient'},</p><p>Your appointment with Dr. ${doctor?.name || 'Doctor'} is requested for <strong>${new Date(date).toLocaleString()}</strong>.</p><p>Reason: ${reason || '—'}</p>`;
    const doctorHtml = `<p>Hi Dr. ${doctor?.name || 'Doctor'},</p><p>You have a new appointment request from <strong>${patient?.name || 'Patient'}</strong> for <strong>${new Date(date).toLocaleString()}</strong>.</p><p>Reason: ${reason || '—'}</p>`;

    // Send to patient
    if(patient?.email){
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: patient.email,
        subject: 'Appointment confirmation (DocBook)',
        html: patientHtml
      });
    }

    // Send to doctor
    if(doctor){
      // the Doctor model may not have an email field; for demo we assume doctor's userRef has email or doctor has email field
      let doctorEmail = doctor.email;
      if(!doctorEmail && doctor.userRef){
        const docUser = await User.findByPk(doctor.userRef);
        doctorEmail = docUser?.email;
      }
      if(doctorEmail){
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: doctorEmail,
          subject,
          html: doctorHtml
        });
      }
    }

    res.json({ appointment: appt });
  }catch(err){ console.error('Booking error', err); res.status(500).json({ error: err.message }); }
});

router.get('/', async (req,res)=>{
  const { patientId, doctorId } = req.query;
  const where = {};
  if(patientId) where.patientId = patientId;
  if(doctorId) where.doctorId = doctorId;
  const appts = await Appointment.findAll({ where });
  res.json({ appointments: appts });
});

module.exports = router;
