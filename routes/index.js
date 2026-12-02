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

/* Информация о мире Monarch */
router.get('/realm', function(req, res, next) {
  res.render('realm', {
    title: 'О мире Monarch',
    summary: 'Владения Игниса, Люмины и Умбры — три стихии и три трона.'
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