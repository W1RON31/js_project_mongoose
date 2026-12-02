const express = require('express');
const router = express.Router();
const monarchs = require('../data/monarchs');

router.get('/', function(req, res) {
  const selectedElement = (req.query.element || '').trim();
  const allMonarchs = Object.values(monarchs);

  const filteredMonarchs = selectedElement && selectedElement !== 'Все'
    ? allMonarchs.filter(function(monarch) {
        return monarch.element.toLowerCase() === selectedElement.toLowerCase();
      })
    : allMonarchs;

  const elements = ['Все', ...new Set(allMonarchs.map(function(monarch) {
    return monarch.element;
  }))];

  res.render('index', {
    title: 'Monarch — Мир Правителей',
    monarchs: filteredMonarchs,
    elements: elements,
    selectedElement: selectedElement || 'Все'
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