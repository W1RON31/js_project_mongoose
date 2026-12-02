const { Monarch } = require('../models/monarch');

module.exports = async function(req, res, next) {
  res.locals.nav = [];

  try {
    const menu = await Monarch.find(null, { _id: 0, title: 1, nick: 1 });
    console.log(menu);
    if (menu.length !== 0) {
      res.locals.nav = menu;
    }
  } catch (err) {
    console.error(err);
  }

  next();
};
