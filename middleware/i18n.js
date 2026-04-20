const en = require('../locales/en');
const ar = require('../locales/ar');

const locales = { en, ar };

module.exports = (req, res, next) => {
  // Switch language via ?setLang=ar / ?setLang=en
  if (req.query.setLang && locales[req.query.setLang]) {
    req.session.lang = req.query.setLang;
    // Redirect back to the same page without the query param
    const redirect = req.path || '/';
    return res.redirect(redirect);
  }

  const lang = req.session.lang || 'en';
  const strings = locales[lang] || en;

  // t() helper available in all views
  res.locals.t = (key) => strings[key] !== undefined ? strings[key] : key;
  res.locals.lang = lang;
  res.locals.dir = strings.dir;
  res.locals.fontClass = strings.fontClass;
  res.locals.isArabic = lang === 'ar';

  next();
};
