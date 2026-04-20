const express = require('express');
const router = express.Router();
const inquiries = require('../data/inquiries');

router.get('/', (req, res) => {
  res.render('contact', { title: res.locals.t('contact_title') });
});

router.post('/', (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email) {
    req.flash('error', 'Name and email are required.');
    return res.redirect('/contact');
  }
  inquiries.create({ name, email, phone, message });
  req.flash('success', res.locals.t('contact_success'));
  res.redirect('/contact');
});

module.exports = router;
