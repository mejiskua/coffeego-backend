const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class OrderService {
  async getAllOrders() {
    return prisma.order.findMany({
      include: { items: { include: { menuItem: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createOrder({ clientName, pickupTime, items }) {
    const menuIds = items.map((i) => i.menuItemId);
    const dbItems = await prisma.menuItem.findMany({
      where: { id: { in: menuIds } },
    });

    let totalPrice = 0;
    const orderItemsData = items.map((item) => {
      const found = dbItems.find((db) => db.id === item.menuItemId);
      if (!found) throw new Error(`Позицію меню з ID ${item.menuItemId} не знайдено`);
      totalPrice += found.price * item.quantity;
      return { menuItemId: found.id, quantity: item.quantity };
    });

    return prisma.order.create({
      data: {
        clientName: clientName.trim(),
        pickupTime,
        totalPrice,
        items: { create: orderItemsData },
      },
      include: { items: true },
    });
  }
}

module.exports = new OrderService();
