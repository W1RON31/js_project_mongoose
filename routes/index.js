const express = require('express');
const router = express.Router();
const monarchs = require('../data/monarchs');

router.get('/', function(req, res) {
  res.render('index', {
    title: 'Monarch — Мир Правителей',
    monarchs: Object.values(monarchs)
  });
});

router.get('/realm', function(req, res) {
  res.render('realm', {
    title: 'О мире Monarch',
    summary: 'Мир Monarch разделён между тремя великими правителями — Игнисом, Люминой и Умброй. Каждый монарх управляет собственной стихией, хранит древние владения и обладает уникальными способностями.'
  });
});

router.get('/monarchs/:slug', function(req, res, next) {
  const monarch = monarchs[req.params.slug];

  if (!monarch) {
    return next();
  }

  res.render('monarch', monarch);
});

module.exports = router;