const express = require('express');
const router = express.Router();
const db = require('../data/properties');

router.get('/', (req, res) => {
  const { type, status, search } = req.query;
  let filtered = db.getAll();
  if (type) filtered = filtered.filter(p => p.type === type);
  if (status) filtered = filtered.filter(p => p.status === status);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
    );
  }
  const all = db.getAll();
  const types = [...new Set(all.map(p => p.type))];
  const statuses = [...new Set(all.map(p => p.status))];
  res.render('properties', { title: 'Properties', properties: filtered, types, statuses, filters: { type, status, search } });
});

router.get('/:id', (req, res) => {
  const property = db.getById(req.params.id);
  if (!property) return res.status(404).render('404', { title: '404' });
  const related = db.getAll().filter(p => p.type === property.type && p.id !== property.id).slice(0, 3);
  res.render('property-detail', { title: property.title, property, related });
});

module.exports = router;
