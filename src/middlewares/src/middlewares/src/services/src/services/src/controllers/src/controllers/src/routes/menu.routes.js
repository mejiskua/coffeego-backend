const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menu.controller');
const { adminAuthMiddleware } = require('../middlewares/auth.middleware');
const { validateMenuItem } = require('../middlewares/validate.middleware');

router.get('/', menuController.getMenu);
router.post('/', adminAuthMiddleware, validateMenuItem, menuController.addMenuItem);
router.put('/:id', adminAuthMiddleware, validateMenuItem, menuController.updateMenuItem);
router.delete('/:id', adminAuthMiddleware, menuController.deleteMenuItem);

module.exports = router;
