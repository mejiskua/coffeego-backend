const validateMenuItem = (req, res, next) => {
  const { name, price } = req.body;
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({ error: 'Назва товару має містити щонайменше 2 символи' });
  }
  if (typeof price !== 'number' || price <= 0) {
    return res.status(400).json({ error: 'Ціна має бути додатним числом' });
  }
  next();
};

const validateOrder = (req, res, next) => {
  const { clientName, pickupTime, items } = req.body;
  if (!clientName || typeof clientName !== 'string' || clientName.trim().length < 2) {
    return res.status(400).json({ error: 'Вкажіть коректне ім\'я клієнта' });
  }
  if (!pickupTime || !/^\d{2}:\d{2}$/.test(pickupTime)) {
    return res.status(400).json({ error: 'Час самовивозу має бути у форматі HH:MM' });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Кошик замовлення не може бути порожнім' });
  }
  next();
};

module.exports = { validateMenuItem, validateOrder };
