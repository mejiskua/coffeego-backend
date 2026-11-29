const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class MenuService {
  async getAllItems() {
    return prisma.menuItem.findMany({ where: { isAvailable: true } });
  }

  async createItem(data) {
    return prisma.menuItem.create({
      data: {
        name: data.name.trim(),
        description: data.description || '',
        price: data.price,
      },
    });
  }

  async updateItem(id, data) {
    return prisma.menuItem.update({
      where: { id: Number(id) },
      data,
    });
  }

  async deleteItem(id) {
    return prisma.menuItem.delete({
      where: { id: Number(id) },
    });
  }
}

module.exports = new MenuService();
