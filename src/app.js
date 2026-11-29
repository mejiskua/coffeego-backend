require('dotenv').config();
const express = require('express');
const cors = require('cors');
const menuRoutes = require('./routes/menu.routes');
const orderRoutes = require('./routes/order.routes');

const app = express();
app.use(cors());
app.use(express.json());

// RESTful API маршрути
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

// Глобальний обробник помилок
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Внутрішня помилка сервера' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`CoffeeGo Back-end запущено на порту ${PORT}`);
});
