const express = require('express');
const router = express.Router();
const db = require('../data/properties');

router.get('/', (req, res) => {
  res.render('index', { title: 'Home', featured: db.getFeatured() });
});

module.exports = router;
