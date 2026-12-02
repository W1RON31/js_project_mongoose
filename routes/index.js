var express = require('express');
var router = express.Router();
var monarchs = require('../data/monarchs');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Monarch Realm' });
});

/* Страница Игниса */
router.get('/ignis', function(req, res, next) {
  res.render('monarch', monarchs.ignis);
});

/* Страница Люмины */
router.get('/lumina', function(req, res, next) {
  res.render('monarch', monarchs.lumina);
});

/* Страница Умбры */
router.get('/umbra', function(req, res, next) {
  res.render('monarch', monarchs.umbra);
});

module.exports = router;