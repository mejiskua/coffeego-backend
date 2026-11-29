const menuService = require('../services/menu.service');

exports.getMenu = async (req, res, next) => {
  try {
    const items = await menuService.getAllItems();
    res.json(items);
  } catch (err) {
    next(err);
  }
};

exports.addMenuItem = async (req, res, next) => {
  try {
    const created = await menuService.createItem(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

exports.updateMenuItem = async (req, res, next) => {
  try {
    const updated = await menuService.updateItem(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.deleteMenuItem = async (req, res, next) => {
  try {
    await menuService.deleteItem(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
