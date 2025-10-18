const express = require('express');
const router = express.Router();
const { Doctor } = require('../models/index');

router.get('/', async (req,res)=>{
  const docs = await Doctor.findAll({ limit: 50 });
  res.json({ doctors: docs });
});

router.post('/', async (req,res)=>{
  try{
    if(req.query.admin !== 'true') return res.status(403).json({ msg: 'Admin only (demo)' });
    const d = await Doctor.create(req.body);
    res.json({ doctor: d });
  }catch(err){ res.status(500).json({ error: err.message }); }
});

module.exports = router;
