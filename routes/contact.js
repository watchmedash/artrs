const express = require('express');
const router = express.Router();
const inquiries = require('../data/inquiries');

router.get('/', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

router.post('/', (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email) {
    req.flash('error', 'Name and email are required.');
    return res.redirect('/contact');
  }
  inquiries.create({ name, email, phone, message });
  req.flash('success', "Thank you! We'll get back to you within 24 hours.");
  res.redirect('/contact');
});

module.exports = router;
