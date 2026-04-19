const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');
const db = require('../data/properties');
const inquiries = require('../data/inquiries');

// LOGIN
router.get('/login', (req, res) => {
  if (req.session.admin) return res.redirect('/admin');
  res.render('admin/login', { title: 'Admin Login' });
});
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
    req.session.admin = { username };
    req.flash('success', 'Welcome back!');
    return res.redirect('/admin');
  }
  req.flash('error', 'Invalid credentials.');
  res.redirect('/admin/login');
});
router.post('/logout', (req, res) => { req.session.destroy(); res.redirect('/admin/login'); });

router.use(requireAdmin);

// DASHBOARD
router.get('/', (req, res) => {
  res.render('admin/dashboard', { title: 'Dashboard', stats: db.getStats(), recentProperties: db.getAll().slice(-4).reverse(), unread: inquiries.getUnreadCount() });
});

// PROPERTIES LIST
router.get('/properties', (req, res) => {
  res.render('admin/properties', { title: 'Manage Properties', properties: db.getAll(), unread: inquiries.getUnreadCount() });
});

// NEW PROPERTY FORM
router.get('/properties/new', (req, res) => {
  res.render('admin/property-form', { title: 'Add Property', property: null, unread: inquiries.getUnreadCount() });
});

// Helper: parse gallery from form + uploaded files
function buildGallery(req, existingGallery = []) {
  // gallery_files = newly uploaded gallery images
  const files = req.files ? req.files.filter(f => f.fieldname === 'gallery_files') : [];
  // gallery_urls[] = URL inputs for gallery
  const urls = [].concat(req.body.gallery_url || []);
  const captions = [].concat(req.body.gallery_caption || []);

  // Start with kept existing items (those whose index wasn't deleted)
  const keepIdxs = [].concat(req.body.keep_gallery || []).map(Number);
  let gallery = existingGallery.filter((_, i) => keepIdxs.includes(i));

  // Add URL-based entries
  urls.forEach((url, i) => {
    if (url && url.trim()) gallery.push({ url: url.trim(), caption: captions[i] || '' });
  });

  // Add uploaded file entries — captions come from gallery_file_caption[]
  const fileCaptions = [].concat(req.body.gallery_file_caption || []);
  files.forEach((f, i) => {
    gallery.push({ url: '/uploads/' + f.filename, caption: fileCaptions[i] || '' });
  });

  return gallery;
}

// CREATE
router.post('/properties', upload.fields([{ name: 'image_file', maxCount: 1 }, { name: 'gallery_files', maxCount: 10 }]), (req, res) => {
  const data = { ...req.body };
  const imgFile = req.files && req.files['image_file'] ? req.files['image_file'][0] : null;
  if (imgFile) data.image = '/uploads/' + imgFile.filename;
  data.gallery = buildGallery(req);
  db.create(data);
  req.flash('success', 'Property added successfully.');
  res.redirect('/admin/properties');
});

// EDIT FORM
router.get('/properties/:id/edit', (req, res) => {
  const property = db.getById(req.params.id);
  if (!property) return res.redirect('/admin/properties');
  res.render('admin/property-form', { title: 'Edit Property', property, unread: inquiries.getUnreadCount() });
});

// UPDATE
router.post('/properties/:id', upload.fields([{ name: 'image_file', maxCount: 1 }, { name: 'gallery_files', maxCount: 10 }]), (req, res) => {
  const existing = db.getById(req.params.id);
  const data = { ...req.body };
  const imgFile = req.files && req.files['image_file'] ? req.files['image_file'][0] : null;
  if (imgFile) data.image = '/uploads/' + imgFile.filename;
  else if (!data.image && existing) data.image = existing.image;
  data.gallery = buildGallery(req, existing ? existing.gallery : []);
  db.update(req.params.id, data);
  req.flash('success', 'Property updated.');
  res.redirect('/admin/properties');
});

// DELETE
router.post('/properties/:id/delete', (req, res) => {
  db.delete(req.params.id);
  req.flash('success', 'Property deleted.');
  res.redirect('/admin/properties');
});

// INQUIRIES
router.get('/inquiries', (req, res) => {
  res.render('admin/inquiries', { title: 'Inquiries', inquiries: inquiries.getAll(), unread: inquiries.getUnreadCount() });
});
router.post('/inquiries/:id/read', (req, res) => { inquiries.markRead(req.params.id); res.redirect('/admin/inquiries'); });
router.post('/inquiries/:id/delete', (req, res) => { inquiries.delete(req.params.id); req.flash('success', 'Deleted.'); res.redirect('/admin/inquiries'); });

module.exports = router;
