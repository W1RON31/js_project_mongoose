var express = require('express');
var router = express.Router();
var monarchs = require('../data/monarchs');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', {
    title: 'Monarch Realm',
    monarchs: Object.values(monarchs)
  });
});

/* Страница конкретного монарха по slug */
router.get('/monarchs/:slug', function(req, res, next) {
  const monarch = monarchs[req.params.slug];

  if (!monarch) {
    return next();
  }

  res.render('monarch', monarch);
});

module.exports = router;