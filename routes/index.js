const express = require('express');
const router = express.Router();
const monarchs = require('../data/monarchs');

router.get('/', function(req, res) {
  const selectedElement = (req.query.element || '').trim();
  const searchQuery = (req.query.q || '').trim().toLowerCase();
  const allMonarchs = Object.values(monarchs);

  const filteredMonarchs = allMonarchs.filter(function(monarch) {
    const matchesElement =
      !selectedElement ||
      selectedElement === 'Все' ||
      monarch.element.toLowerCase() === selectedElement.toLowerCase();

    const searchableText = [
      monarch.name,
      monarch.title,
      monarch.element,
      monarch.domain,
      monarch.description,
      ...(monarch.abilities || [])
    ]
      .join(' ')
      .toLowerCase();

    const matchesQuery = !searchQuery || searchableText.includes(searchQuery);

    return matchesElement && matchesQuery;
  });

  const elements = ['Все', ...new Set(allMonarchs.map(function(monarch) {
    return monarch.element;
  }))];

  res.render('index', {
    title: 'Monarch — Мир Правителей',
    monarchs: filteredMonarchs,
    elements: elements,
    selectedElement: selectedElement || 'Все',
    searchQuery: req.query.q || ''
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