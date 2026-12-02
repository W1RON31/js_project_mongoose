var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Monarch Realm' });
});

/* Страница Игниса */
router.get('/ignis', function(req, res, next) {
  res.send("<h1>Монарх Игнис</h1>");
});

/* Страница Люмины */
router.get('/lumina', function(req, res, next) {
  res.send("<h1>Монарх Люмина</h1>");
});

/* Страница Умбры */
router.get('/umbra', function(req, res, next) {
  res.send("<h1>Монарх Умбра</h1>");
});

module.exports = router;
