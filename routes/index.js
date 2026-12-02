const express = require('express');
const router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.greeting = 'MonarchRealm!!';
  res.render('index', { title: 'Monarch App' });
});

module.exports = router;
