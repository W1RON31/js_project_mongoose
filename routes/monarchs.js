const express = require('express');
const router = express.Router();

router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор для маршрутов, начинающихся с monarchs');
});

router.get('/:nick', function(req, res, next) {
  res.send(req.params.nick);
});

module.exports = router;
