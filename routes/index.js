var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Monarch Realm' });
});

/* Страница Игниса */
router.get('/ignis', function(req, res, next) {
  res.render('monarch', {
    name: 'Игнис',
    title: 'Владыка Пламени',
    description: 'Монарх огненных земель и кузниц.'
  });
});

/* Страница Люмины */
router.get('/lumina', function(req, res, next) {
  res.render('monarch', {
    name: 'Люмина',
    title: 'Хранительница Света',
    description: 'Монархиня сияющих вершин и рассвета.'
  });
});

/* Страница Умбры */
router.get('/umbra', function(req, res, next) {
  res.render('monarch', {
    name: 'Умбра',
    title: 'Повелитель Теней',
    description: 'Монарх ночных пределов и безмолвия.'
  });
});

module.exports = router;
