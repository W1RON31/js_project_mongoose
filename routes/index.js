const express = require('express');
const router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.cookie('greeting', 'MonarchRealm!!').render('index', { title: 'Monarch App' });
});

module.exports = router;
