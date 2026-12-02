const express = require('express');
const router = express.Router();
const { Monarch } = require('../models/monarch');

router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор для маршрутов, начинающихся с monarchs');
});

router.get('/:nick', async function(req, res, next) {
  try {
    const monarchs = await Monarch.find({ nick: req.params.nick });
    console.log(monarchs);
    if (!monarchs.length) {
      return next(new Error('Такой Монарх в базе monarch_db не найден'));
    }
    const monarch = monarchs[0];
    res.render('monarch', {
      title: monarch.title || monarch.name || monarch.nick,
      picture: monarch.avatar,
      desc: monarch.desc || '',
      element: monarch.element || '',
      domain: monarch.domain || ''
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
